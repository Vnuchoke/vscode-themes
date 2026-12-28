# Vnuchoke Themes — Visual Studio Code

Личная коллекция цветовых тем для Visual Studio Code.

## Включённые темы

- **Primer Dark** (`vs-dark`) — полная пересборка на обновлённой палитре Primer Dark (Command Center, Sticky Scroll, Diff/Merge, Terminal ANSI, Chat/AI, `semanticHighlighting`).

## Установка

Скачайте `vnuchoke-themes-1.0.0.vsix` из [Releases](https://github.com/Vnuchoke/vscode-themes/releases/latest) и выполните:

```bash
code --install-extension vnuchoke-themes-1.0.0.vsix --force --do-not-sync
```

*(Флаг `--do-not-sync` нужен, чтобы Settings Sync не удалял локальный `.vsix` до публикации в Marketplace.)*

Затем нажмите `Ctrl+K Ctrl+T` и выберите **Primer Dark**.

## Как добавить новую тему

1. Положите файл `themes/<slug>-color-theme.json`.
2. Добавьте запись в `package.json` → `contributes.themes`.
3. Обновите версию в `package.json`, выполните `npm run build` и `npm run verify`.
4. Запушьте тег `vX.Y.Z` — GitHub Actions соберёт `.vsix` в Release (и опубликует в Marketplace / Open VSX, если заданы секреты `VSCE_PAT` / `OVSX_TOKEN`).

## Лицензия

MIT — см. [LICENSE](LICENSE) и [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
