import pandas as pd

def cleandata():
 dataFrame = pd.read_csv("uploads/Users.csv")

 for i in dataFrame.columns:
    if dataFrame[i].dtype in ['float64', 'int64']:
        dataFrame[i] = dataFrame[i].fillna(dataFrame[i].median())
    elif dataFrame[i].dtype == 'object' and i != 'Name':
        dataFrame[i] = dataFrame[i].fillna(dataFrame[i].mode()[0])
    elif i == 'Name':
        dataFrame.dropna(subset=['Name'], inplace=True )

 dataFrame.to_csv("uploads/Users.csv", index=False)
