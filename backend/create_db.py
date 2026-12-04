import pymysql

try:
    connection = pymysql.connect(host='localhost', user='root', password='')
    cursor = connection.cursor()
    cursor.execute("CREATE DATABASE IF NOT EXISTS sharing_caring_db;")
    print("Database created successfully")
    connection.close()
except Exception as e:
    print(f"Error: {e}")
