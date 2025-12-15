# Step 1: Build the React app
FROM node:18 AS build

WORKDIR /app

COPY package.json yarn.lock ./
RUN yarn install

COPY . .

# Accept build-time environment variables (injected via build args)
ARG REACT_APP_ACCOUNT_BASE_URL
ARG REACT_APP_ACCOUNTS_API_KEY

# Export them as environment variables for React to consume during `yarn build`
ENV REACT_APP_ACCOUNT_BASE_URL=$REACT_APP_ACCOUNT_BASE_URL
ENV REACT_APP_ACCOUNTS_API_KEY=$REACT_APP_ACCOUNTS_API_KEY

RUN yarn build

# Step 2: Serve with Nginx
FROM nginx:alpine

COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
