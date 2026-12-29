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

- **[Медленный запрос в PostgreSQL: что дать ИИ, чтобы он нашёл причину](https://dygnite.github.io/uptime-blog/posts/postgres-slow-query/)**<br>Находим запрос, собираем для модели план и схему, проверяем её совет на цифрах. Полный путь от 113 миллисекунд до 0,03.
- **[Память Redis кончается: находим виновника вместе с ИИ](https://dygnite.github.io/uptime-blog/posts/redis-memory/)**<br>Кто занял память, почему вытеснение удаляет не то и как дать модели факты, не показывая ей данные.
- **[ИИ-дежурный: от алерта до диагноза](https://dygnite.github.io/uptime-blog/posts/ai-oncall/)**<br>Как поручить модели первые минуты разбора и что дать ей на вход, чтобы она не гадала.
- **[ИИ предлагает, пайплайн проверяет](https://dygnite.github.io/uptime-blog/posts/ai-guardrails/)**<br>Манифест от модели выглядит правильно. Пять проверок, которые отличат «выглядит» от «работает».
- **[Права для ИИ в Kubernetes: читать можно, менять нельзя](https://dygnite.github.io/uptime-blog/posts/ai-rbac/)**<br>Отдельная учётная запись, короткий токен и защита от инструкций, спрятанных в логах.

### Самовосстановление

- **[Что значит инфраструктура, которая чинит себя сама](https://dygnite.github.io/uptime-blog/posts/self-healing/)**<br>Четыре уровня самовосстановления: от перезапуска контейнера до ИИ, который ищет причину. И граница, где нужен человек.
- **[Ansible чинит, ИИ выбирает плейбук](https://dygnite.github.io/uptime-blog/posts/ansible-runbooks/)**<br>Почему модели не стоит писать команды на лету и как дать ей меню из проверенных действий.
- **[Откат без человека: Argo CD и Argo Rollouts](https://dygnite.github.io/uptime-blog/posts/auto-rollback/)**<br>Система сама возвращает ручные правки и останавливает плохую версию, а ИИ объясняет, что пошло не так.

### Фундамент

- **[Как уменьшить Docker-образ и не сломать сборку](https://dygnite.github.io/uptime-blog/posts/docker-image/)**<br>Многоэтапная сборка, порядок слоёв и .dockerignore: три правки, которые дают почти весь эффект.
- **[Под перезапускается: что проверять и в каком порядке](https://dygnite.github.io/uptime-blog/posts/pod-restarts/)**<br>От describe до кодов выхода. Короткий маршрут, который сужает поиск причины CrashLoopBackOff.
- **[Быстрый пайплайн: кэш, параллельность, ранний отказ](https://dygnite.github.io/uptime-blog/posts/fast-pipeline/)**<br>Почему сборку ждут двенадцать минут и как сократить ожидание, не выбрасывая проверки.
- **[Terraform в команде: состояние, блокировки и план в ревью](https://dygnite.github.io/uptime-blog/posts/terraform-team/)**<br>Что настроить до того, как инфраструктуру начнёт менять второй человек.
- **[Алерты, которые не хочется отключить](https://dygnite.github.io/uptime-blog/posts/useful-alerts/)**<br>Как перейти от «процессор выше 80%» к сигналам о том, что плохо пользователям.

## Как устроен сайт

Статьи лежат в Markdown, [Astro](https://astro.build) собирает из них статические страницы, а GitHub Actions публикует их на GitHub Pages после каждого push в `main`. Обложки и картинки для соцсетей рисует код: у каждой статьи своя форма потока.

| Путь | Что внутри |
| --- | --- |
| `src/content/posts` | Тексты статей |
| `src/pages` | Главная, статья, «Обо мне», RSS, поиск, картинки для соцсетей |
| `src/lib/forms.js` | Формы обложек |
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
topic: "Фундамент"
date: 2027-01-15
cover: squeeze
---

Текст статьи.

## Раздел

> Важная мысль, выделенная в тексте.
```

- `cover`: рисунок обложки. Варианты: heal, focus, sieve, branch, gate, rewind, squeeze, pods, lanes, braid, spike, rise.
- `draft: true`: статья видна при `npm run dev`, но на сайт не попадает. В открытом репозитории её исходник всё равно виден всем.
- `order`: порядок статей с одинаковой датой, меньшее число выше.
- Список, темы, поиск, оглавление, RSS, карта сайта и картинка для соцсетей обновляются сами. Список статей в этом README дополните вручную.

## Просмотр у себя

Нужен Node.js 22.23.4 или новее.

```bash
npm install
npm run dev
```
