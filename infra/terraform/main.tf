provider "aws" {
  region = "us-east-1"
}

resource "aws_vpc" "medsight_vpc" {
  cidr_block = "10.0.0.0/16"
  enable_dns_hostnames = true
  
  tags = {
    Name = "MEDSIGHT-X-OMEGA-VPC"
  }
}

resource "aws_eks_cluster" "omega_cluster" {
  name     = "omega-clinical-compute-01"
  role_arn = aws_iam_role.eks_role.arn

  vpc_config {
    subnet_ids = aws_subnet.private_subnets[*].id
  }
}

resource "aws_eks_node_group" "gpu_nodes" {
  cluster_name    = aws_eks_cluster.omega_cluster.name
  node_group_name = "gpu-inference-group"
  node_role_arn   = aws_iam_role.node_role.arn
  subnet_ids      = aws_subnet.private_subnets[*].id

  scaling_config {
    desired_size = 3
    max_size     = 10
    min_size     = 1
  }

  instance_types = ["p3.2xlarge"] # NVIDIA V100 for inference

  labels = {
    workload = "ai-inference"
    accelerator = "nvidia-gpu"
  }
}

resource "aws_db_instance" "postgres_clinical" {
  allocated_storage    = 100
  db_name              = "medsight_prod"
  engine               = "postgres"
  engine_version       = "15.3"
  instance_class       = "db.r6g.large"
  username             = "admin"
  password             = var.db_password
  skip_final_snapshot  = true
  multi_az             = true
}

resource "aws_s3_bucket" "dicom_storage" {
  bucket = "medsight-dicom-vault-01"
  
  versioning {
    enabled = true
  }

  server_side_encryption_configuration {
    rule {
      apply_server_side_encryption_by_default {
        sse_algorithm = "AES256"
      }
    }
  }
}
