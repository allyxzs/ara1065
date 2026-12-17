.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1065 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1065 demo

grafico:
	./bin/ara1065 grafico > assets/grafico.svg

serve:
	./bin/ara1065 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1065 grafico > /tmp/ara1065-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1065-grafico-check.svg
	./bin/ara1065 demo > /dev/null
	./bin/ara1065 analyze exemplo/linhas.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
