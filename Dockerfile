# Install dependencies if needed
FROM node:24-alpine as dev
WORKDIR /app
COPY package.json yarn.lock ./
RUN npx yarn --frozen-lockfile
COPY . .
ENTRYPOINT ["npx", "yarn"]
CMD ["dev"]

# Build production dist
FROM node:24-alpine as builder
WORKDIR /app
ENV NODE_ENV production
COPY --from=dev /app/node_modules ./node_modules
COPY . . 
RUN npx yarn build
RUN rm -rf node_modules
RUN npx yarn --frozen-lockfile --production

# Run production version only with necessary files
FROM node:24-alpine as production
WORKDIR /app
ENV NODE_ENV production
RUN addgroup --system --gid 1001 nextjs \
  && adduser --system --uid 1001 nextjs
COPY --from=builder --chown=nextjs:nextjs /app/.next ./.next
COPY --from=builder --chown=nextjs:nextjs /app/public ./public
COPY --from=builder --chown=nextjs:nextjs /app/node_modules ./node_modules
COPY --from=builder --chown=nextjs:nextjs /app/package.json ./package.json
USER nextjs
CMD ["npx", "yarn", "start"]