import os

basedir = os.path.abspath(os.path.dirname(__file__))

class Config:
    SECRET_KEY = os.environ.get("SECRET_KEY", "fallback-secret")
    MONGO_URI = os.environ.get("MONGO_URI", "mongodb://localhost:27017/credit-risk")
    UPLOAD_FOLDER = os.path.join(basedir, 'uploads')  
