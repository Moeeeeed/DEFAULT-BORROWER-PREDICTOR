from flask import Flask
from flask_cors import CORS
from config import Config
from api.auth_routes import auth_blueprint
from api.Login import login
from api.uploadcsv import uploadcsv
from api.admin import Admin
import os
from dataprocessing.cleandata import cleandata
from dataprocessing.processdata import process_borrowers_csv

cleandata()
process_borrowers_csv()

from api.borrowers import borrowers_BP
from api.addborrowers import addborrowers
from api.Dashboard import Dashboard
from api.riskanalysis import Riskanalysis

app = Flask(__name__)
app.config.from_object(Config)

CORS(app,
     resources={r"/*": {"origins": "http://192.168.18.44:5173"}},
     supports_credentials=True)


if not os.path.exists(app.config['UPLOAD_FOLDER']):
    os.makedirs(app.config['UPLOAD_FOLDER'])

app.register_blueprint(auth_blueprint, url_prefix="/auth")
app.register_blueprint(login, url_prefix="/auth")
app.register_blueprint(uploadcsv, url_prefix="/api") 
app.register_blueprint(borrowers_BP, url_prefix="/api")
app.register_blueprint(addborrowers, url_prefix="/api")
app.register_blueprint(Dashboard, url_prefix="/api")
app.register_blueprint(Riskanalysis,url_prefix="/api")
app.register_blueprint(Admin,url_prefix="/api")


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
