import json
import random
from datetime import datetime, timedelta

def generate_mock_patient():
    first_names = ["John", "Jane", "Alice", "Robert", "Elena", "Marcus", "Sita", "Hiroshi"]
    last_names = ["Doe", "Smith", "Johnson", "Williams", "Chen", "Garcia", "Patel", "Tanaka"]
    
    patient_id = f"PX-{random.randint(10000, 99999)}"
    return {
        "id": patient_id,
        "full_name": f"{random.choice(first_names)} {random.choice(last_names)}",
        "date_of_birth": (datetime.now() - timedelta(days=random.randint(7000, 30000))).isoformat(),
        "gender": random.choice(["Male", "Female", "Other"]),
        "ehr_id": f"EHR-{patient_id}"
    }

def generate_mock_scan(patient_id):
    modalities = ["CT", "MRI", "XR", "PET"]
    body_parts = ["Chest", "Brain", "Abdomen", "Pelvis", "Spine"]
    
    scan_id = random.randint(1000, 9999)
    modality = random.choice(modalities)
    body_part = random.choice(body_parts)
    
    findings = {
        "AI_Analysis": "Evidence of interstitial thickening in the right lower lobe.",
        "Anomalies": random.randint(0, 5),
        "Clinical_Urgency": random.uniform(0, 1),
        "Agent_Consensus": "Bacterial Pneumonia suspected."
    }
    
    return {
        "id": scan_id,
        "patient_id": patient_id,
        "modality": modality,
        "body_part": body_part,
        "findings": findings,
        "urgency_score": findings["Clinical_Urgency"]
    }

if __name__ == "__main__":
    patients = [generate_mock_patient() for _ in range(10)]
    scans = [generate_mock_scan(p["id"]) for p in patients for _ in range(2)]
    
    with open("mock_data.json", "w") as f:
        json.dump({"patients": patients, "scans": scans}, f, indent=4)
    
    print("Generated 10 mock patients and 20 scans.")
