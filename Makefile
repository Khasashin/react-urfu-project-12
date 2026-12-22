install:
	npm ci

build:
	rm -rf dist
	npm run build

start:
	npx start-server -s ./dist

start-frontend:
	npm run dev

develop:
	make start & make start-frontend

lint:
	npm run lint

lint-fix:
	npm run lint:fix

test:
	npm run test
