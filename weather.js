// Weather page: embeds three Grafana dashboards that are shared externally ("public dashboards").
// Visitors see only the saved panels; Grafana runs only the queries stored in the dashboard.
// The period is passed in the URL (from/to), which works because time selection is enabled
// on all three shared dashboards.

const GRAFANA = 'https://wetter.timokleger.com/public-dashboards/';
const WEATHER_DASHBOARD = GRAFANA + 'fd8b5e6239a04f3d9c3bb68a7d4ffd36';  // "Wetter Niederhelfenschwil"
const CLIMATE_DASHBOARD = GRAFANA + 'a65092b8e40d405cb0cf89ebae18f52b';  // "Klima Niederhelfenschwil"
const YEAR_DASHBOARD = GRAFANA + '120959cadac343e99d461146c42c4da8';     // "Klima Jahresverlauf"

const WEATHER_PERIODS = { day: 'now-24h', week: 'now-7d', month: 'now-30d', year: 'now-1y' };
const CLIMATE_FIRST_YEAR = 2014;  // first complete year of the station (installed 07.12.2013)

// the dashboards follow the site's light/dark mode
const THEME = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

function setWeatherPeriod(period) {
  const frame = document.getElementById('weatherDashboard');
  if (!frame) return;
  const from = WEATHER_PERIODS[period] || WEATHER_PERIODS.week;
  frame.src = `${WEATHER_DASHBOARD}?from=${from}&to=now&timezone=browser&theme=${THEME}`;
}

// Reference period from the start of year `from` to the end of year `to` (UTC, only complete
// months count in the dashboard). For the current year the range ends now.
function setClimatePeriod(from, to) {
  const frame = document.getElementById('climateDashboard');
  if (!frame) return;
  if (from > to) [from, to] = [to, from];
  const start = Date.UTC(from, 0, 1);
  const end = to >= new Date().getFullYear() ? Date.now() : Date.UTC(to + 1, 0, 1);
  frame.src = `${CLIMATE_DASHBOARD}?from=${start}&to=${end}&timezone=utc&theme=${THEME}`;
}

// The year dashboard uses its time range as the selected year.
function setClimateYear(year) {
  const frame = document.getElementById('climateYearDashboard');
  if (!frame) return;
  frame.src = `${YEAR_DASHBOARD}?from=${Date.UTC(year, 0, 1)}&to=${Date.UTC(year + 1, 0, 1)}&timezone=utc&theme=${THEME}`;
}

function initClimateSelectors() {
  const fromSelect = document.getElementById('climateFrom');
  const toSelect = document.getElementById('climateTo');
  const allButton = document.getElementById('climateAll');
  if (!fromSelect || !toSelect) return;

  const currentYear = new Date().getFullYear();
  const lastFullYear = currentYear - 1;
  for (let year = CLIMATE_FIRST_YEAR; year <= currentYear; year++) {
    fromSelect.add(new Option(String(year), String(year)));
    toSelect.add(new Option(String(year), String(year)));
  }
  fromSelect.value = String(CLIMATE_FIRST_YEAR);
  toSelect.value = String(lastFullYear);

  const apply = () => setClimatePeriod(Number(fromSelect.value), Number(toSelect.value));
  fromSelect.addEventListener('change', apply);
  toSelect.addEventListener('change', apply);
  if (allButton) {
    allButton.addEventListener('click', () => {
      fromSelect.value = String(CLIMATE_FIRST_YEAR);
      toSelect.value = String(lastFullYear);
      apply();
    });
  }
  apply();

  const yearSelect = document.getElementById('climateYear');
  if (yearSelect) {
    for (let year = currentYear; year >= CLIMATE_FIRST_YEAR; year--) {
      yearSelect.add(new Option(String(year), String(year)));
    }
    yearSelect.value = String(currentYear);
    yearSelect.addEventListener('change', () => setClimateYear(Number(yearSelect.value)));
    setClimateYear(currentYear);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('input[name="period"]').forEach(radio => {
    radio.addEventListener('change', () => setWeatherPeriod(radio.value));
  });
  const checked = document.querySelector('input[name="period"]:checked');
  setWeatherPeriod(checked ? checked.value : 'week');
  initClimateSelectors();
});
