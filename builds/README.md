# builds/

The project's code (build track) or draft (document track) goes here, in one folder named for the project, laid out as the profile's `PROFILE.md` shows.

```
builds/
  <project-name>/
```

- **embed:** a single `index.html`. Once GitHub Pages is on, it's live at `<pages-url>/builds/<project-name>/`.
- **apps-script-webapp:** `appsscript.json`, `server/`, and `ui/`, copied from `profiles/apps-script-webapp/starter/` in the first task. Set `ORG_NAME` and the brand tokens from the area, and set the repository variable `APPS_SCRIPT_DIR` to `builds/<project-name>` so GitHub Actions can deploy it.
- **workshop, report, plan, communication:** Markdown drafts (labeled DRAFT), plus a `final/` folder for the exported files once Gordon approves them. The final files also go to the area's shared drive.
