import { Settings, Clock, Scan, ShieldAlert, Gamepad2 } from 'lucide-react';
import type { HassEntity } from '../../types/homeassistant';
import {
  BATTERY_EMPTY_ICON_SVG,
  BATTERY_LOW_ICON_SVG,
  BATTERY_MEDIUM_ICON_SVG,
  BATTERY_FULL_ICON_SVG,
} from '../../constants/icons';
import { useTranslation } from '../../hooks/useTranslation';
import type { SupportedLanguage } from '../../i18n/locales';
import '../Header/Header.scss';

function formatCurrentArea(cm2: number): string {
  const m2 = cm2 / 10000;
  return `${m2 < 10 ? m2.toFixed(1) : Math.round(m2)} м²`;
}

interface ValetudoHeaderProps {
  vacuumEntity: HassEntity;
  batteryEntity?: HassEntity;
  currentStatsAreaEntity?: HassEntity;
  currentStatsTimeEntity?: HassEntity;
  deviceName: string;
  restrictionsMode?: boolean;
  onRestrictionsToggle?: () => void;
  onSettingsClick?: () => void;
  /** Opens in a new tab when the gamepad button is pressed. The button is hidden when unset. */
  manualControlUrl?: string;
  language?: SupportedLanguage;
}

export function ValetudoHeader({
  vacuumEntity,
  batteryEntity,
  currentStatsAreaEntity,
  currentStatsTimeEntity,
  deviceName,
  restrictionsMode,
  onRestrictionsToggle,
  onSettingsClick,
  manualControlUrl,
  language,
}: ValetudoHeaderProps) {
  const { t } = useTranslation(language);
  const stateLabels: Record<string, string> = {
    docked: t('valetudo.status.docked'),
    cleaning: t('valetudo.status.cleaning'),
    paused: t('valetudo.status.paused'),
    returning: t('valetudo.status.returning'),
    idle: t('valetudo.status.idle'),
    error: t('valetudo.status.error'),
  };

  const formatCurrentTime = (seconds: number): string => {
    const totalMin = Math.floor(seconds / 60);
    const hours = Math.floor(totalMin / 60);
    const mins = totalMin % 60;
    if (hours > 0) return t('valetudo.time.hours_minutes', { h: String(hours), m: String(mins) });
    return t('valetudo.time.minutes', { m: String(totalMin) });
  };

  const batteryLevel = batteryEntity ? Number(batteryEntity.state) : null;
  const statusText = stateLabels[vacuumEntity.state] ?? vacuumEntity.state;

  const isActive = ['cleaning', 'paused', 'returning'].includes(vacuumEntity.state);
  const currentAreaCm = currentStatsAreaEntity ? Number(currentStatsAreaEntity.state) : NaN;
  const currentTimeSec = currentStatsTimeEntity ? Number(currentStatsTimeEntity.state) : NaN;
  const showCurrentStats = isActive && !isNaN(currentAreaCm) && !isNaN(currentTimeSec) && currentAreaCm > 0;

  const hasBattery = batteryLevel !== null && !isNaN(batteryLevel);

  const getBatteryIcon = () => {
    if (batteryLevel === null || isNaN(batteryLevel)) return null;
    if (batteryLevel >= 80) return BATTERY_FULL_ICON_SVG;
    if (batteryLevel >= 60) return BATTERY_MEDIUM_ICON_SVG;
    if (batteryLevel >= 20) return BATTERY_LOW_ICON_SVG;
    return BATTERY_EMPTY_ICON_SVG;
  };

  return (
    <div className="header">
      <div className={`header__top${manualControlUrl && onSettingsClick ? ' header__top--two-actions' : ''}`}>
        {onRestrictionsToggle && (
          <button
            className={`header__restrictions-btn${restrictionsMode ? ' header__restrictions-btn--active' : ''}`}
            onClick={onRestrictionsToggle}
            type="button"
            aria-label={t('valetudo.restrictions_label')}
            title={t('valetudo.restrictions_label')}
          >
            <ShieldAlert size={20} />
          </button>
        )}
        <div className="header__title-wrapper">
          <h2 className="header__title">
            <span className="header__title-text" title={deviceName}>
              {deviceName}
            </span>
            <span className="header__title-version">{__APP_VERSION__}</span>
          </h2>
          <p className="header__status">
            {statusText}
            {hasBattery && (
              <span className="header__status-battery">
                <span className="header__stat-icon">{getBatteryIcon()}</span>
                <span className="header__stat-value">{batteryLevel}%</span>
              </span>
            )}
          </p>
        </div>
        {(manualControlUrl || onSettingsClick) && (
          <div className="header__actions">
            {manualControlUrl && (
              <button
                className="header__settings-btn"
                onClick={() => window.open(manualControlUrl, '_blank', 'noopener')}
                type="button"
                aria-label="Manual control"
                title="Manual control"
              >
                <Gamepad2 />
              </button>
            )}
            {onSettingsClick && (
              <button className="header__settings-btn" onClick={onSettingsClick} type="button" aria-label="Settings">
                <Settings />
              </button>
            )}
          </div>
        )}
      </div>

      {showCurrentStats ? (
        <div className="header__stats">
          {showCurrentStats && (
            <>
              <div className="header__stat">
                <span className="header__stat-icon header__stat-icon--area">
                  <Scan size={16} />
                </span>
                <span className="header__stat-value">{formatCurrentArea(currentAreaCm)}</span>
              </div>
              <div className="header__stat">
                <span className="header__stat-icon header__stat-icon--cleaning-time">
                  <Clock size={16} />
                </span>
                <span className="header__stat-value">{formatCurrentTime(currentTimeSec)}</span>
              </div>
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}
