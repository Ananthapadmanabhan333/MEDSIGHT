from sqlalchemy import Column, Integer, String, DateTime, JSON, ForeignKey, Float
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.base_class import Base

class Patient(Base):
    __tablename__ = "patients"
    
    id = Column(String, primary_key=True, index=True)
    full_name = Column(String, index=True)
    date_of_birth = Column(DateTime)
    gender = Column(String)
    ehr_id = Column(String, unique=True, index=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    scans = relationship("MedicalScan", back_populates="patient")
    records = relationship("ClinicalRecord", back_populates="patient")

class MedicalScan(Base):
    __tablename__ = "medical_scans"
    
    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(String, ForeignKey("patients.id"))
    modality = Column(String) # CT, MRI, XR, etc.
    body_part = Column(String)
    dicom_path = Column(String)
    findings = Column(JSON) # AI generated findings
    urgency_score = Column(Float)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    patient = relationship("Patient", back_populates="scans")

class ClinicalRecord(Base):
    __tablename__ = "clinical_records"
    
    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(String, ForeignKey("patients.id"))
    record_type = Column(String) # LAB, NOTE, PRESCRIPTION
    content = Column(String)
    metadata_json = Column(JSON)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    patient = relationship("Patient", back_populates="records")
