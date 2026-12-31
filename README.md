<a href="https://dygnite.github.io/uptime-blog/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/banner-dark.svg">
    <img src=".github/assets/banner-light.svg" width="100%" alt="Аптайм: DevOps вместе с ИИ">
  </picture>
</a>

# Аптайм

Блог Александра Дьяченко о том, как выпускать изменения без страха, быстро находить причины сбоев и держать сервисы в строю. ИИ помогает, решения остаются за человеком.

**[Читать блог](https://dygnite.github.io/uptime-blog/)** · [Обо мне](https://dygnite.github.io/uptime-blog/about/) · [RSS](https://dygnite.github.io/uptime-blog/rss.xml)

## Статьи

### ИИ-помощник

- **[Процессор занят наполовину, а сервис тормозит](https://dygnite.github.io/uptime-blog/posts/k8s-requests-limits/)**<br>Подбираем requests и limits в Kubernetes вместе с ИИ. Если показать модели только средние цифры, она посоветует ровно то, что уже сломано.
- **[ИИ написал запрос к Prometheus. По нему ошибок всегда 100%](https://dygnite.github.io/uptime-blog/posts/promql-ai-tests/)**<br>Запрос красивый, синтаксис верный, график рисуется. Только числа неправильные. Учимся ловить это до того, как алерт позвонит ночью.
- **[Как разобрать медленный запрос в PostgreSQL вместе с ИИ](https://dygnite.github.io/uptime-blog/posts/postgres-slow-query/)**<br>По одному тексту запроса модель гадает. С планом и статистикой уже нет. Пример, где 113 мс превратились в 0,03.
- **[Куда делась память в Redis и чем тут поможет ИИ](https://dygnite.github.io/uptime-blog/posts/redis-memory/)**<br>Включили вытеснение, и Redis удалил все сессии, а мусор оставил. Разбираемся, почему так и как найти настоящего виновника.
- **[Что ИИ успеет, пока дежурный ищет ноутбук](https://dygnite.github.io/uptime-blog/posts/ai-oncall/)**<br>Первые минуты инцидента уходят на сбор фактов. Его можно отдать модели, если не дать ей гадать.
- **[ИИ предлагает, пайплайн проверяет](https://dygnite.github.io/uptime-blog/posts/ai-guardrails/)**<br>Модель придумала поле, которого в Kubernetes нет, и на глаз этого не видно. Собираем проверки, которые заметят.
- **[Пускаем ИИ в Kubernetes, но только посмотреть](https://dygnite.github.io/uptime-blog/posts/ai-rbac/)**<br>Проще всего отдать агенту свой kubeconfig. Вместе со всеми своими правами. Делаем ему отдельный вход.

### Самовосстановление

- **[Инфраструктура, которая чинит себя сама](https://dygnite.github.io/uptime-blog/posts/self-healing/)**<br>Половина этой фантастики уже работает в любом кластере Kubernetes. Смотрим, где она заканчивается и что можно доверить ИИ.
- **[Ansible чинит, ИИ выбирает плейбук](https://dygnite.github.io/uptime-blog/posts/ansible-runbooks/)**<br>Дать модели shell на сервере страшно, и правильно, что страшно. Дадим ей меню из готовых плейбуков.
- **[Плохая версия должна откатываться сама](https://dygnite.github.io/uptime-blog/posts/auto-rollback/)**<br>Argo CD отменяет ручные правки, Argo Rollouts останавливает неудачную выкладку. ИИ здесь нужен уже после.

### Практика

- **[Как Docker-образ похудел с 1,43 ГБ до 15 МБ](https://dygnite.github.io/uptime-blog/posts/docker-image/)**<br>Внутри программа на десять строк, а весит образ как фильм. Выкидываем лишнее и заодно ищем пароль, который вроде бы удалили.
- **[Под перезапускается, и непонятно почему](https://dygnite.github.io/uptime-blog/posts/pod-restarts/)**<br>CrashLoopBackOff говорит только о том, что контейнер упал не в первый раз. Причину он не знает, но следы остались.
- **[Пайплайн идёт двенадцать минут. Куда они уходят?](https://dygnite.github.io/uptime-blog/posts/fast-pipeline/)**<br>Часть проверок просто стоит в очереди друг за другом. Разбираем, что запустить рядом, что кэшировать и что уронить пораньше.
- **[Когда Terraform запускает уже не один человек](https://dygnite.github.io/uptime-blog/posts/terraform-team/)**<br>Пока инфраструктуру меняет один человек, сходит с рук почти всё. Что настроить до появления второго.
- **[Алерты, которые не хочется отключить](https://dygnite.github.io/uptime-blog/posts/useful-alerts/)**<br>«Процессор выше 80%» будит по ночам и ничего не значит. Чем его заменить, чтобы телефон звонил по делу.

## База

**[Технологии DevOps](https://dygnite.github.io/uptime-blog/base/)**: по странице на каждую (суть, первые команды, частые ошибки) и короткие статьи с опытами. Больше всего про Kubernetes, Docker, Kafka, Redis и PostgreSQL.

- Технология: файл в `src/content/base`. Поле `group` задаёт группу, `order` место в ней.
- Статья: файл в папке технологии, например `src/content/notes/docker/moya-statya.md`. Поля `title`, `lead`, `date`, `cover`, `order`. Адрес получится `/base/docker/moya-statya/`.
- Статьи блога, у которых в поле `tag` есть название технологии, появляются внизу её страницы сами.

## Как устроен сайт

Статьи лежат в Markdown, [Astro](https://astro.build) собирает из них статические страницы, а GitHub Actions публикует их на GitHub Pages после каждого push в `main`. Обложки и картинки для соцсетей рисует код: у каждой статьи своя форма потока.

| Путь | Что внутри |
| --- | --- |
| `src/content/posts` | Тексты статей |
| `src/content/base`, `src/content/notes` | Раздел «База»: технологии и статьи о них |
| `src/pages` | Главная, статья, «Обо мне», RSS, поиск, картинки для соцсетей |
| `src/lib/forms.js` | Формы обложек |
| `src/lib/code-theme.js`, `src/lib/code-langs.js` | Подсветка кода: что каким цветом и дополнительные языки |
| `src/scripts` | Анимированная сеть и рисунки |
| `src/styles/site.css` | Цвета, шрифты, светлая и тёмная темы |
| `src/layouts/Base.astro` | Шапка, подвал, переключатель темы |
| `.github/workflows/deploy.yml` | Сборка и публикация |

## Новая статья

Создайте файл `src/content/posts/moya-statya.md`. Имя файла станет адресом: `/posts/moya-statya/`.

```markdown
---
title: "Заголовок"
lead: "Одно-два предложения: они видны на карточке, в поиске и в соцсетях."
tag: "Docker"
topic: "Практика"
date: 2027-01-15
cover: squeeze
---

Текст статьи.

## Раздел

> Важная мысль, выделенная в тексте.
```

- `cover`: рисунок обложки. Варианты: heal, focus, sieve, branch, gate, rewind, squeeze, pods, lanes, braid, spike, rise.
- `draft: true`: статья видна при `npm run dev`, но на сайт не попадает. В открытом репозитории её исходник всё равно виден всем.
- `topic`: раздел на главной. Внутри раздела новые статьи идут первыми. Порядок разделов задан в `src/lib/site.js`.
- `order`: порядок статей с одинаковой датой, меньшее число выше.
- Код: укажите язык сразу после открывающих трёх кавычек, например ` ```yaml `, тогда он раскрасится. Чаще всего нужны bash, yaml, sql, dockerfile, python, hcl, json, nginx, groovy, promql, logql, redis, elasticsearch; `console` для команд с `$` вместе с выводом, `text` для голого вывода и запросов к модели.
- Список, темы, поиск, оглавление, RSS, карта сайта и картинка для соцсетей обновляются сами. Список статей в этом README дополните вручную.

## Просмотр у себя

Нужен Node.js 22.23.4 или новее.

```bash
npm install
npm run dev
```
