from flask import request, current_app, jsonify
import pandas as pd
import os
from . import uploadcsv

@uploadcsv.route("/uploadcsv", methods=["POST"])
def uploadfiles():
    file = request.files.get('file')
    if not file or not file.filename.endswith('.csv'):
        return jsonify({"error": "Invalid file - must be CSV"}), 400

    try:
        save_path = os.path.join(current_app.config['UPLOAD_FOLDER'], file.filename)
        file.save(save_path)

        dataframe = pd.read_csv(save_path)
        missingvalues = 0

        for colname in dataframe.columns:
            if dataframe[colname].dtype in ['int64', 'float64']:
                missingvalues += dataframe[colname].isnull().sum()
                dataframe[colname] = dataframe[colname].fillna(dataframe[colname].median())
            elif dataframe[colname].dtype == 'object' and colname != 'Name':
                missingvalues += dataframe[colname].isnull().sum()
                dataframe[colname] = dataframe[colname].fillna(dataframe[colname].mode()[0])

        noOfRowsDropped = dataframe['Name'].isnull().sum()
        dataframe = dataframe.dropna(subset=['Name'])

        return jsonify({
            "message": f"The invalid rows are {noOfRowsDropped} and missing values filled are {missingvalues}"
        }), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500
