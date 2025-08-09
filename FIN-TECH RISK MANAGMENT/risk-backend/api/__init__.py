from flask import Blueprint

auth_blueprint = Blueprint("auth", __name__)
login = Blueprint("login", __name__)
uploadcsv = Blueprint("uploadcsv", __name__)
borrowers_BP=Blueprint("borrowers",__name__)
addborrowers=Blueprint("addborrowers",__name__)
Dashboard=Blueprint("Dashboard",__name__)
Riskanalysis=Blueprint("Riskanalysis",__name__)
Admin=Blueprint("Admin",__name__)