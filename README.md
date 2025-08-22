# Copy below code in Dockerfile inside the cloned repository
```
FROM node

WORKDIR /app/node_bind_mount

COPY . .

RUN npm ci

EXPOSE 3045

CMD ["npm","start"]
```

# Use below command to build the application inside docker to create image and run the image to create container and sync local files with container file using bind mount

```
docker build -t node_build_mount . 

docker run -it -v "$(pwd):/app/node_bind_mount" -p 4000:3045 node_build_mount
```