---
title: "Быстрый пайплайн: кэш, параллельность, ранний отказ"
lead: "Почему сборку ждут двенадцать минут и как сократить ожидание, не выбрасывая проверки."
tag: "CI/CD"
topic: "Фундамент"
date: 2026-12-27
cover: lanes
order: 9
---

Когда пайплайн идёт долго, люди переключаются на другое, копят изменения и реже отправляют код. Ускорять его стоит не ради цифры, а ради коротких циклов.

## Перестаньте выполнять независимое по очереди

Линтеру не нужен результат тестов, а тестам не нужен готовый образ. Если запустить их вместе, общее время определит самый долгий этап, а не сумма всех.

<figure class="bars"><div>По очереди<p style="display:flex;margin:0"><span class="c1" style="width:17%">2</span><span class="c4" style="width:50%">Тесты, 6</span><span class="c0" style="width:33%">Образ, 4</span></p></div><div>Линтер<span class="c1" style="width:17%">2</span></div><div>Тесты<span class="c4" style="width:50%">6 минут</span></div><div>Образ<span class="c0" style="width:33%">4</span></div><figcaption>Условный пример: 12 минут по очереди и 6 минут параллельно. Публикация образа ждёт успеха всех трёх.</figcaption></figure>

```
on: pull_request
concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true
jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: make lint
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-go@v7
        with:
          go-version-file: go.mod
          cache-dependency-path: go.sum
      - run: go test ./...
```

Блок `concurrency` отменяет старый запуск, когда в ту же ветку пришёл новый коммит. `setup-go` сам кэширует модули и результаты сборки. По умолчанию ключ кэша строится по `go.mod`, поэтому в примере явно указан `go.sum`.

## Кэшируйте то, что редко меняется

Ключ кэша привязывайте к файлу блокировки зависимостей: `go.sum`, `package-lock.json`, `poetry.lock`. Ключ без хеша будет отдавать устаревшие пакеты, а слишком точный не сработает никогда.

## Падайте как можно раньше

Форматирование и статический анализ занимают секунды, и часть проверок удобно выполнять ещё до отправки, через pre-commit. Тяжёлые сквозные тесты можно оставить для основной ветки.

> Нестабильный тест дороже медленного: он приучает нажимать «перезапустить» не глядя. Уберите его в карантин и заведите задачу с владельцем и сроком.

Источники: [кэш зависимостей](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching), [управление параллельностью](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency).
