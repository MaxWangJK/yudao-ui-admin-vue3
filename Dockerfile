FROM 192.168.10.206:8888/library/nginx:latest

ENV TZ=Asia/Shanghai

#创建app目录
WORKDIR /app

COPY ./dist/  /app

#COPY ./ssl/*  /etc/nginx

ADD ./nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
