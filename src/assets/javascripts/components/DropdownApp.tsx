import { useEffect, useState } from "preact/hooks";
import { useI18n } from "../i18n";
import type { Lang, TranslationKey } from "../i18n";
import Dropdown from "./Dropdown";
import Icon, { IconName } from "./Icon";
import Tooltip from "./Tooltip";
import type { AppSettings, ItemViewMode, Layout, Theme } from "../models/settings";

const THEMES: Theme[] = ["light", "sepia", "night", "calino", "system"];

const LANGUAGES: { code: Lang; name: string }[] = [
  { code: "en", name: "English" },
  { code: "de", name: "Deutsch" },
  { code: "es", name: "Español" },
  { code: "fr", name: "Français" },
  { code: "ja", name: "日本語" },
  { code: "pt", name: "Português" },
  { code: "ru", name: "Русский" },
  { code: "zh", name: "简体中文" },
];

const LAYOUTS: { code: Layout; name: TranslationKey; icon: IconName }[] = [
  { code: "3column", name: "layout_3column", icon: "col3" },
  { code: "2column", name: "layout_2column", icon: "col2" },
];

const ITEM_VIEW_MODES: { code: ItemViewMode; name: TranslationKey }[] = [
  { code: "readable", name: "view_readable" },
  { code: "full", name: "view_full" },
];

function RetentionInput({
  value,
  onCommit,
}: {
  value: number;
  onCommit: (value: number) => void;
}) {
  const [text, setText] = useState(String(value));

  useEffect(() => {
    setText(String(value));
  }, [value]);

  const commit = () => {
    const next = Number.parseInt(text, 10);
    if (!Number.isFinite(next) || next < 1) {
      setText(String(value));
      return;
    }
    if (next !== value) onCommit(next);
  };

  return (
    <input
      type="number"
      min={1}
      className="c-input text-end"
      style={{ width: "80px" }}
      value={text}
      onInput={e => setText((e.target as HTMLInputElement).value)}
      onBlur={commit}
      onKeyDown={e => {
        e.stopPropagation();
        if (e.key === "Enter") (e.target as HTMLInputElement).blur();
      }}
    />
  );
}

interface DropdownAppProps {
  settings: AppSettings;
  onShowShortcuts: () => void;
  requiresAuth: boolean;
  onLogout: () => void;
}

export default function DropdownApp({
  settings,
  onShowShortcuts,
  requiresAuth,
  onLogout,
}: DropdownAppProps) {
  const { t } = useI18n();

  return (
    <Dropdown
      toggleClass=""
      drop="start"
      title={t("settings_main")}
      button={<Icon name="anchor" />}>
      <div className="c-dropdown-header" role="heading" aria-level={2}>
        {t("theme")}
      </div>
      <div className="row text-center m-0">
        {THEMES.map(th => (
          <Tooltip key={th} label={th} className="col px-0">
            <button
              type="button"
              className={`c-button-link theme-swatch w-100 px-0 rounded-0 theme-${th}`}
              aria-label={th}
              aria-pressed={settings.values.theme_name.value === th}
              onClick={e => {
                e.stopPropagation();
                settings.update({ theme_name: th });
              }}
            />
          </Tooltip>
        ))}
      </div>
      <div className="c-dropdown-divider" />
      <div className="c-dropdown-header" role="heading" aria-level={2}>
        {t("layout")}
      </div>
      <div className="d-flex">
        {LAYOUTS.map(layout => (
          <Tooltip key={layout.name} label={t(layout.name)} className="col-3 px-0 flex-fill theme-swatch">
            <button
              type="button"
              className={`c-dropdown-item flex-fill`}
              aria-label={layout.name}
              aria-pressed={settings.values.layout.value === layout.code}
              onClick={e => {
                e.stopPropagation();
                settings.update({ layout: layout.code });
              }}
            ><Icon className="me-1" name={layout.icon} /></button>
          </Tooltip>
        ))}
      </div>
      <div className="c-dropdown-divider" />
      <div className="c-dropdown-header" role="heading" aria-level={2}>
        {t("column3_view")}
      </div>
      <div className="d-flex">
        {ITEM_VIEW_MODES.map(mode => (
          <Tooltip key={mode.code} label={t(mode.name)} className="col px-0 flex-fill">
            <button
              type="button"
              className="c-dropdown-item w-100 text-center"
              aria-pressed={settings.values.item_view_mode.value === mode.code}
              onClick={e => {
                e.stopPropagation();
                settings.update({ item_view_mode: mode.code });
              }}>
              {t(mode.name)}
            </button>
          </Tooltip>
        ))}
      </div>
      <div className="c-dropdown-divider" />
      <div className="c-dropdown-header" role="heading" aria-level={2}>
        {t("unread_view")}
      </div>
      <label className="d-flex align-items-center justify-content-between gap-2 px-3 py-1 cursor-pointer user-select-none">
        <span>{t("hide_empty_feeds")}</span>
        <input
          type="checkbox"
          checked={settings.values.unread_hide_empty.value}
          onChange={e =>
            settings.update({ unread_hide_empty: (e.target as HTMLInputElement).checked })
          }
          style={{ accentColor: "var(--v-active-bg)" }}
        />
      </label>
      <div className="c-dropdown-divider" />
      <div className="c-dropdown-header" role="heading" aria-level={2}>
        {t("retention")}
      </div>
      <div className="d-flex align-items-center justify-content-between gap-2 px-2 py-1">
        <span>{t("keep_items")}</span>
        <RetentionInput
          value={settings.values.items_keep_size.value}
          onCommit={value => settings.update({ items_keep_size: value })}
        />
      </div>
      <div className="d-flex align-items-center justify-content-between gap-2 px-2 py-1">
        <span>{t("keep_days")}</span>
        <RetentionInput
          value={settings.values.items_keep_days.value}
          onCommit={value => settings.update({ items_keep_days: value })}
        />
      </div>

      <div className="c-dropdown-divider" />
      <button
        type="button"
        className="c-dropdown-item w-100 text-start d-flex gap-1"
        onClick={onShowShortcuts}>
        <Icon className="me-1" name="help-circle" />
        {t("shortcuts")}
      </button>

      <div className="c-dropdown-divider" />
      <div className="c-dropdown-header" role="heading" aria-level={2} style={{ lineHeight: 1.2 }}>
        <span lang="en">A</span> / <span lang="ja">あ</span> / <span lang="zh">文</span>
      </div>
      <div className="container">
        <div className="row">
          {LANGUAGES.map(lang => (
            <Tooltip key={lang.code} label={lang.name} className="col-3 px-0">
              <button
                type="button"
                className="c-dropdown-item text-center w-100"
                aria-label={lang.name}
                aria-pressed={settings.values.language.value === lang.code}
                onClick={e => {
                  e.stopPropagation();
                  settings.update({ language: lang.code });
                }}>
                {lang.code}
              </button>
            </Tooltip>
          ))}
        </div>
      </div>

      {requiresAuth && (
        <>
          <div className="c-dropdown-divider" />
          <button
            type="button"
            className="c-dropdown-item w-100 text-start d-flex gap-1"
            onClick={onLogout}>
            <Icon className="me-1" name="log-out" />
            {t("log_out")}
          </button>
        </>
      )}
    </Dropdown>
  );
}
