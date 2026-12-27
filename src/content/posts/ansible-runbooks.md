---
title: "Ansible чинит, ИИ выбирает плейбук"
lead: "Почему модели не стоит писать команды на лету и как дать ей меню из проверенных действий."
tag: "ИИ и Ansible"
topic: "Самовосстановление"
date: 2026-12-27
cover: branch
order: 4
---

Самый рискованный вариант самовосстановления: ИИ сам придумывает команду и сразу выполняет её на сервере. Самый скучный и надёжный: у вас есть проверенные плейбуки, а ИИ только выбирает подходящий.

## Известное событие: хватит правила

Event-Driven Ansible слушает алерты и запускает плейбук, когда совпало условие. Модель здесь не нужна:

```
- name: Реакция на алерты
  hosts: all
  sources:
    - ansible.eda.alertmanager:
        host: 0.0.0.0
        port: 8000
  rules:
    - name: Заканчивается место
      condition: >-
        event.alert.labels.alertname == "DiskAlmostFull"
        and event.alert.status == "firing"
      action:
        run_playbook:
          name: playbooks/clean_logs.yml
```

Две детали, на которых легко споткнуться. Адрес вебхука в Alertmanager должен содержать путь, например `http://eda:8000/alerts`: запрос на корень не примут. И плейбук запустится только на хосте из метки `instance`, поэтому её значение без порта должно совпадать с именем в inventory. Если имя сервера лежит в другой метке, укажите её в `data_host_path`.

## Неясное событие: ИИ выбирает из меню

Алерт «выросло время ответа» может означать десять разных вещей. Тут модель полезна, но отвечает она не командой, а названием действия из списка. Ответ проверяет обычный код:

```
CATALOG = {
    "clean_logs":      {"playbook": "clean_logs.yml",  "auto": True},
    "restart_service": {"playbook": "restart.yml",     "auto": True},
    "failover_db":     {"playbook": "failover_db.yml", "auto": False},
}

def check(answer: dict, alert_host: str) -> str:
    name = answer.get("action")
    if not isinstance(name, str):
        return "escalate"           # модель вернула не строку
    action = CATALOG.get(name)
    if action is None:
        return "escalate"           # такого действия нет
    if answer.get("host") != alert_host:
        return "escalate"           # чужой сервер
    return "run" if action["auto"] else "ask_human"
```

Чего нет в каталоге, того ИИ сделать не может, как бы убедительно он это ни объяснял. Каталог лежит в Git и меняется через ревью.

## Три предохранителя

- **Счётчик.** Не больше двух запусков в час на один сервер. Третий означает, что лечим симптом.
- **Радиус.** Один узел за раз, а не вся группа.
- **Проверка после.** Плейбук завершился успешно, но алерт не погас? Значит, не помогло, зовём человека.

> Плейбук для автозапуска должен быть идемпотентным: второй запуск подряд ничего не ломает и ничего не меняет. Проверьте это до того, как отдать его автоматике.

Источник: [документация Ansible Rulebook](https://docs.ansible.com/projects/rulebook/en/latest/getting_started.html).
