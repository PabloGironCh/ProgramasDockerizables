//api

docker build -t api .

docker run -d -p 8001:8001 --name api_d api

//programaSimple

docker build -t programa_simple .

docker run -it --name p_s programa_simple

//backend

docker build -t backend .

docker run -d -p 3000:3000 --name bknd backend

//frontend

docker build -t frontend .

docker run -d -p 4200:80 --name ftnd frontend

//DB/docker

docker build -t mysql_custom:1.0 .

docker run -d \
  --name mysql_BBDD_I3G2 \
  -p 3306:3306 \
  mysql_custom:1.0

