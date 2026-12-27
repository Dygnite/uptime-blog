---
title: "Откат без человека: Argo CD и Argo Rollouts"
lead: "Система сама возвращает ручные правки и останавливает плохую версию, а ИИ объясняет, что пошло не так."
tag: "GitOps"
topic: "Самовосстановление"
date: 2026-12-27
cover: rewind
order: 6
---

Частый источник сбоев — изменения, которые вносим мы сами. Значит, самое полезное, чему можно научить систему, — вовремя отступить. Для этого ИИ не нужен: решение принимают метрики.

## Возврат ручных правок

Argo CD сравнивает кластер с Git. По умолчанию правка руками не вызывает автоматической синхронизации. Это меняет параметр `selfHeal`:

```
spec:
  syncPolicy:
    automated:
      selfHeal: true
      prune: true   # удалять то, чего больше нет в Git
```

Теперь правка через `kubectl edit` исчезнет через несколько секунд. Предупредите команду: во время инцидента это удивляет. И помните, что при автоматической синхронизации откатить приложение кнопкой в Argo CD нельзя, отменяйте изменение в Git.

## Остановка плохой версии

Argo Rollouts выпускает новую версию на часть трафика и проверяет метрику. Не прошла — выкладка прерывается, трафик возвращается на стабильную версию.

```
apiVersion: argoproj.io/v1alpha1
kind: AnalysisTemplate
metadata:
  name: success-rate
spec:
  metrics:
    - name: success-rate
      interval: 1m
      count: 5
      failureLimit: 1
      successCondition: len(result) > 0 && result[0] >= 0.99
      provider:
        prometheus:
          address: http://prometheus.monitoring:9090
          query: |
            sum(rate(http_requests_total{app="shop",track="canary",code!~"5.."}[2m]))
            / sum(rate(http_requests_total{app="shop",track="canary"}[2m]))
```

```
# фрагмент Rollout
strategy:
  canary:
    steps:
      - setWeight: 10
      - pause: { duration: 2m }
      - analysis:
          templates:
            - templateName: success-rate
      - setWeight: 50
      - pause: { duration: 5m }
```

Метки `app` и `track` здесь для примера, подставьте свои. Запрос должен считать только новую версию: в общей статистике 10% плохого трафика почти незаметны. Проверка `len(result) > 0` нужна на случай, когда у новой версии ещё нет запросов: отсутствие данных тогда считается неудачей.

Ровно 10% трафика `setWeight` даёт только вместе с `trafficRouting`, то есть с ingress-контроллером или service mesh. Без него Argo Rollouts подбирает число реплик, и доля получается приблизительной.

> После отката в Git всё ещё записана плохая версия. Отмените изменение и там, иначе следующая выкладка начнёт с неё.

## Где здесь место ИИ

После отката, а не вместо него. Система уже в безопасности, спешить некуда. Агент берёт разницу между версиями, логи канарейки и график метрики и готовит черновик разбора: что изменилось, какая ошибка появилась, какой коммит с ней связан. Человек проверяет и решает, что чинить.

Источники: [автосинхронизация в Argo CD](https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/), [анализ в Argo Rollouts](https://argo-rollouts.readthedocs.io/en/stable/features/analysis).
