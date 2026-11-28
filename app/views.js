// Page renderers. Each returns an HTML string for #app. All figures come from data.js;
// every figure is shown with its source and year. Controls are plain buttons, selects
// and inputs; main.js binds them after each render.

import {
  HEADLINE, CENSUS_SERIES, AGE_GROUPS, DEMOGRAPHICS, DIVISIONS, DISTRICTS,
  GDP_SERIES, SECTORS, TRADE, INFLATION, ECONOMY_FACTS, HEALTH, LIFE_SERIES,
  EDUCATION, LITERACY_DIVISIONS, SOURCES, META,
} from './data.js';
import { lineChart, barChart, donutChart, hbarList, pyramid, groupedBars } from './charts.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function sourceNote(text) {
  return `<p class="src">Source: ${esc(text)}</p>`;
}

function kpiCards(items) {
  return `<div class="kpis">${items.map((k) => `
    <article class="kpi"><div class="kpi-label">${esc(k.label)}</div>
    <div class="kpi-value">${esc(k.value)}</div>
    <div class="kpi-note">${esc(k.note || '')}</div>
    <div class="kpi-src">${esc(k.source)}</div></article>`).join('')}</div>`;
}

function factGrid(items) {
  return `<div class="facts">${items.map((f) => `
    <div class="fact"><div class="fact-label">${esc(f.label)}</div>
    <div class="fact-value">${esc(f.value)}</div>
    ${f.note ? `<div class="fact-note">${esc(f.note)}</div>` : ''}
    <div class="fact-src">${esc(f.source)}</div></div>`).join('')}</div>`;
}

function card(title, inner, note) {
  return `<section class="card"><h2>${esc(title)}</h2>${inner}${note ? `<p class="src">${esc(note)}</p>` : ''}</section>`;
}

function releaseList() {
  const items = [
    ['Population and Housing Census 2022 — National Report', 'BBS', 'July 2023'],
    ['Household Income and Expenditure Survey 2022', 'BBS', 'May 2023'],
    ['National Accounts 2023–24 (final)', 'BBS', 'June 2024'],
    ['Labour Force Survey 2022', 'BBS', 'March 2023'],
    ['Bangladesh Demographic and Health Survey 2022', 'NIPORT / ICF', 'February 2024'],
    ['Consumer Price Index, October 2026', 'BBS', 'November 2026'],
  ];
  return `<ul class="releases">${items.map(([t, who, when]) =>
    `<li><span class="rel-title">${esc(t)}</span><span class="rel-meta">${esc(who)} · ${esc(when)}</span></li>`).join('')}</ul>`;
}

export function overview() {
  const census = lineChart(CENSUS_SERIES.map((d) => ({ x: String(d.year), y: d.pop })), { label: 'Census population of Bangladesh, 1974 to 2022, in millions' });
  const donut = donutChart(SECTORS, { centre: '100%', centreSub: 'of value added' });
  const legend = `<ul class="legend">${SECTORS.map((s, i) => `<li><span class="sw" style="background:${['#0b5d3b', '#2e8b62', '#c9a227'][i]}"></span><strong>${esc(s.name)} — ${s.share}%</strong><span>${esc(s.detail)}</span></li>`).join('')}</ul>`;
  const divBars = hbarList(DIVISIONS.map((d) => ({ label: d.name, value: d.pop, display: `${d.pop.toFixed(2)}m` })), { max: 45 });
  return `
  <section class="hero">
    <p class="eyebrow">People’s Republic of Bangladesh · National Statistics Portal</p>
    <h1>Bangladesh in numbers</h1>
    <p class="lede">Population, economy, health and education — the country’s official figures in one place, with the source and year of every number. Updated ${esc(META.updated)}.</p>
    <div class="hero-links">
      <a class="btn" href="#/population">Population &amp; demographics</a>
      <a class="btn ghost" href="#/economy">Economy</a>
      <a class="btn ghost" href="#/divisions">Explore all 64 districts</a>
    </div>
  </section>
  ${kpiCards(HEADLINE)}
  <div class="grid2">
    ${card('Population, census by census', `<div class="chart">${census}</div><p class="chart-cap">Census population in millions. Bangladesh counted 165.2 million people in its sixth census, 2022 — up from 149.8 million in 2011.</p>`, 'BBS, Population and Housing Censuses 1974–2022')}
    ${card('What the economy is made of', `<div class="donut-wrap"><div class="donut">${donut}</div>${legend}</div>`, 'BBS National Accounts, FY2023–24 (share of gross value added)')}
  </div>
  <div class="grid2">
    ${card('Where people live — the 8 divisions', `<div class="hbars">${divBars}</div><p class="chart-cap">Dhaka Division alone holds more than a quarter of the country. <a href="#/divisions">See all 64 districts →</a></p>`, 'BBS, Population and Housing Census 2022')}
    ${card('Latest releases', releaseList(), 'Published by BBS, NIPORT and their partners')}
  </div>
  <section class="card">
    <h2>At a glance</h2>
    <p>Bangladesh is the world’s eighth most populous country, on a delta plain of 147,570 km² — one of the most densely settled places on Earth, at 1,116 people per km². Since independence in 1971 it has cut poverty from over 70% to under 19%, raised life expectancy from about 47 years to 72.4, and built the world’s second-largest garment export industry. This portal gathers the figures behind that story, from the census and the national accounts to health and school surveys, and says where each one comes from.</p>
    <p class="src">Figures are as published by the Bangladesh Bureau of Statistics, the World Bank, Bangladesh Bank and UN agencies. Where a figure is an estimate, the page says so. See <a href="#/data">Data &amp; Sources</a> for the full list.</p>
  </section>`;
}

export function population() {
  const census = lineChart(CENSUS_SERIES.map((d) => ({ x: String(d.year), y: d.pop })), { label: 'Census population of Bangladesh, 1974 to 2022, in millions' });
  const pyr = pyramid(AGE_GROUPS, { label: 'Population by five-year age group, Census 2022, percent of total' });
  const divBars = hbarList([...DIVISIONS].sort((a, b) => b.pop - a.pop).map((d) => ({ label: d.name, value: d.pop, display: `${d.pop.toFixed(2)}m` })), { max: 45 });
  return `
  <section class="pagehead"><h1>Population &amp; demographics</h1>
  <p class="lede">165.2 million people were counted in the 2022 census. Bangladesh is young — a median age of 27.6 — and still mostly rural, though a third of the population now lives in towns and cities.</p></section>
  ${factGrid(DEMOGRAPHICS)}
  <div class="grid2">
    ${card('Six censuses, 1974–2022', `<div class="chart">${census}</div><p class="chart-cap">Population in millions. Growth has slowed from over 2% a year in the 1970s to under 1% today.</p>`, 'BBS, Population and Housing Censuses')}
    ${card('Age structure, Census 2022', `<div class="chart">${pyr}</div><p class="chart-cap">Share of the total population in each five-year age group. The wide base of the 1980s and 1990s is now the working-age bulge.</p>`, 'BBS, Population and Housing Census 2022')}
  </div>
  ${card('Population by division', `<div class="hbars">${divBars}</div>`, 'BBS, Population and Housing Census 2022')}
  <section class="card"><h2>How to read these figures</h2>
  <p>The census counts everyone present in Bangladesh on census night; the 2022 census was the country’s first fully digital count. The World Bank’s 2024 estimate of 173.6 million is higher because it projects forward from earlier censuses with a different method — the census count is the official figure. Urban share (31.5%) counts people in city corporations, municipalities and other urban areas as the census defines them.</p></section>`;
}

export function economy() {
  const gdp = lineChart(GDP_SERIES.map((d) => ({ x: String(d.year), y: d.gdp })), { label: 'Nominal GDP of Bangladesh, 2015 to 2024, in billions of US dollars' });
  const growth = barChart(GDP_SERIES.map((d) => ({ x: String(d.year).slice(2), y: d.growth })), { label: 'Real GDP growth of Bangladesh, 2015 to 2024, percent' });
  const donut = donutChart(SECTORS, { centre: '100%', centreSub: 'of value added' });
  const legend = `<ul class="legend">${SECTORS.map((s, i) => `<li><span class="sw" style="background:${['#0b5d3b', '#2e8b62', '#c9a227'][i]}"></span><strong>${esc(s.name)} — ${s.share}%</strong><span>${esc(s.detail)}</span></li>`).join('')}</ul>`;
  const trade = groupedBars(TRADE.map((t) => t.year), TRADE.map((t) => t.exports), TRADE.map((t) => t.remittance), { labelA: 'Exports ($bn)', labelB: 'Remittances ($bn)', label: 'Exports and remittances, fiscal years 2020 to 2024' });
  const infl = lineChart(INFLATION.map((d) => ({ x: d.year, y: d.cpi })), { label: 'Consumer price inflation, annual average, fiscal years 2016 to 2025, percent' });
  return `
  <section class="pagehead"><h1>Economy</h1>
  <p class="lede">A $437 billion economy (2024) that grew on average more than 6% a year for a decade before slowing to 4.2% in FY2023–24. Garments earn four-fifths of export income; remittances from Bangladeshis abroad bring in almost as much again.</p></section>
  ${factGrid(ECONOMY_FACTS)}
  <div class="grid2">
    ${card('GDP, 2015–2024', `<div class="chart">${gdp}</div><p class="chart-cap">Nominal GDP in current US$ billions. The economy more than doubled in nine years.</p>`, 'World Bank, World Development Indicators 2024')}
    ${card('Real GDP growth, 2015–2024', `<div class="chart">${growth}</div><p class="chart-cap">Annual real growth in percent. The 2020 dip is the pandemic year; growth has not returned to the pre-pandemic pace.</p>`, 'BBS National Accounts; World Bank WDI')}
  </div>
  <div class="grid2">
    ${card('What the economy is made of', `<div class="donut-wrap"><div class="donut">${donut}</div>${legend}</div>`, 'BBS National Accounts, FY2023–24 (share of gross value added)')}
    ${card('Exports vs remittances', `<div class="chart">${trade}</div><p class="chart-cap">US$ billions, fiscal years. Exports jumped in FY2022 on garment demand, then fell back in FY2024; remittances stayed above $21bn throughout.</p>`, 'Export Promotion Bureau; Bangladesh Bank')}
  </div>
  ${card('Inflation — the cost of living', `<div class="chart">${infl}</div><p class="chart-cap">Consumer price inflation, annual average, in percent. Inflation ran near 10% through FY2024 and FY2025, the highest in over a decade, driven by food prices and a weaker taka.</p>`, 'BBS, Consumer Price Index')}
  <section class="card"><h2>Reading the economy</h2>
  <p>Fiscal years run July to June, so “FY2024” means July 2023 to June 2024. The taka averaged about 110 to the dollar in FY2024, so dollar figures move with the exchange rate as well as with real output. The garment sector employs about 4 million people, mostly women, and earns roughly $36 billion a year. Reserves fell from $46.4bn in FY2021 to $21.8bn in FY2024 as the central bank sold dollars to steady the currency and pay for imports.</p></section>`;
}

export function health() {
  const life = lineChart(LIFE_SERIES.map((d) => ({ x: String(d.year), y: d.years })), { label: 'Life expectancy at birth in Bangladesh, 1990 to 2023, in years' });
  const mort = `<table class="data-table"><thead><tr><th>Indicator</th><th>1990</th><th>2000</th><th>2010</th><th>2023</th></tr></thead><tbody>
    <tr><td>Life expectancy (years)</td><td>58.5</td><td>65.5</td><td>70.0</td><td>72.4</td></tr>
    <tr><td>Infant mortality (per 1,000 live births)</td><td>100</td><td>66</td><td>39</td><td>24.7</td></tr>
    <tr><td>Under-5 mortality (per 1,000 live births)</td><td>144</td><td>88</td><td>49</td><td>29.1</td></tr>
    <tr><td>Maternal mortality (per 100,000 live births)</td><td>574</td><td>434</td><td>242</td><td>123</td></tr>
  </tbody></table>`;
  return `
  <section class="pagehead"><h1>Health</h1>
  <p class="lede">Life expectancy has risen by 14 years since 1990 and child deaths have fallen by four-fifths. Bangladesh did it on low spending — about 2.4% of GDP — through immunisation, community health workers and falling fertility.</p></section>
  ${factGrid(HEALTH)}
  <div class="grid2">
    ${card('Life expectancy, 1990–2023', `<div class="chart">${life}</div><p class="chart-cap">Years at birth. The gain slowed after 2020, when the pandemic cut about half a year.</p>`, 'World Bank, World Development Indicators')}
    ${card('Thirty years of progress', `${mort}<p class="chart-cap">Mortality has fallen steadily across every measure. The 1990 figures are World Bank estimates; 2023 is the latest published year.</p>`, 'World Bank WDI; UN Maternal Mortality Estimation Inter-Agency Group')}
  </div>
  <section class="card"><h2>What still needs work</h2>
  <p>One child in four under five is stunted, and one in three women of reproductive age is anaemic. Non-communicable diseases — heart disease, diabetes, stroke — now cause about two-thirds of deaths. There are 0.7 physicians per 1,000 people, below the South Asian average, and most health spending is paid out of pocket by households. The government’s target is universal health coverage by 2030.</p></section>`;
}

export function education() {
  const lit = hbarList(LITERACY_DIVISIONS.map((d) => ({ label: d.name, value: d.rate, display: `${d.rate}%` })), { max: 100 });
  const enrol = `<table class="data-table"><thead><tr><th>Level</th><th>Net enrolment</th><th>Students</th><th>Girls</th></tr></thead><tbody>
    <tr><td>Primary (grades 1–5)</td><td>98%</td><td>18.6m</td><td>49%</td></tr>
    <tr><td>Secondary (grades 6–12)</td><td>66%</td><td>13.9m</td><td>53%</td></tr>
    <tr><td>Tertiary (universities &amp; colleges)</td><td>24%*</td><td>4.4m</td><td>43%</td></tr>
  </tbody></table><p class="chart-cap">*Gross enrolment ratio, UNESCO estimate 2022. Net enrolment counts children of the official age for the level; gross counts all enrolled, whatever their age.</p>`;
  return `
  <section class="pagehead"><h1>Education</h1>
  <p class="lede">Three in four Bangladeshis aged seven and over can read and write — up from one in four at independence. Primary school is near-universal, girls now outnumber boys in secondary school, and the challenge has moved to quality: what children actually learn.</p></section>
  ${factGrid(EDUCATION)}
  <div class="grid2">
    ${card('Literacy by division', `<div class="hbars">${lit}</div><p class="chart-cap">Literacy rate, age 7 and over, in percent. Dhaka and Barishal lead; Mymensingh trails by eight points.</p>`, 'BBS, Population and Housing Census 2022')}
    ${card('Enrolment by level', enrol, 'BANBEIS 2023; UNESCO Institute for Statistics')}
  </div>
  <section class="card"><h2>The learning gap</h2>
  <p>Enrolment is not learning. National assessments find about half of grade-3 pupils cannot read a simple grade-2 passage, and only about a third of grade-8 pupils reach the expected standard in mathematics. Bangladesh spends 1.9% of GDP on education — below the 4–6% UNESCO recommends — and the average adult has 7.3 years of schooling. The stipend programme that pays families to keep girls in school is credited with the country’s unusually high female secondary enrolment.</p></section>`;
}

export function divisions(state) {
  const sel = state.division || 'All';
  const q = (state.q || '').toLowerCase();
  const sort = state.sort || 'pop-desc';
  let rows = DISTRICTS.filter((d) => (sel === 'All' || d.division === sel)
    && (!q || d.name.toLowerCase().includes(q)));
  const sorts = {
    'pop-desc': (a, b) => b.pop - a.pop,
    'pop-asc': (a, b) => a.pop - b.pop,
    'name': (a, b) => a.name.localeCompare(b.name),
    'density-desc': (a, b) => (b.pop * 1000) / b.area - (a.pop * 1000) / a.area,
  };
  rows = rows.slice().sort(sorts[sort] || sorts['pop-desc']);
  const cards = DIVISIONS.map((d) => {
    const density = Math.round((d.pop * 1e6) / d.area);
    return `<button class="div-card ${sel === d.name ? 'active' : ''}" data-div="${esc(d.name)}" aria-pressed="${sel === d.name}">
      <span class="div-name">${esc(d.name)}</span>
      <span class="div-pop">${d.pop.toFixed(2)}m people</span>
      <span class="div-meta">${d.districts} districts · HQ ${esc(d.hq)} · ${density.toLocaleString('en-US')}/km²</span>
      <span class="div-bar"><span style="width:${((d.pop / 44.22) * 100).toFixed(1)}%"></span></span>
    </button>`;
  }).join('');
  const tableRows = rows.map((d) => {
    const density = Math.round((d.pop * 1000) / d.area);
    return `<tr><td>${esc(d.name)}</td><td>${esc(d.division)}</td><td class="num">${(d.pop * 1000).toLocaleString('en-US')}</td><td class="num">${d.area.toLocaleString('en-US')}</td><td class="num">${density.toLocaleString('en-US')}</td></tr>`;
  }).join('');
  const options = ['All', ...DIVISIONS.map((d) => d.name)].map((n) =>
    `<option value="${esc(n)}" ${sel === n ? 'selected' : ''}>${esc(n === 'All' ? 'All divisions' : n)}</option>`).join('');
  return `
  <section class="pagehead"><h1>Divisions &amp; districts</h1>
  <p class="lede">Bangladesh has 8 divisions and 64 districts. Pick a division to filter the table, search by district name, or sort by population, name or density.</p></section>
  <div class="div-grid">${cards}</div>
  <section class="card"><h2>All 64 districts <span class="count">${rows.length} shown</span></h2>
    <div class="controls">
      <label>Division <select id="div-filter">${options}</select></label>
      <label>Search <input id="dist-search" type="search" placeholder="District name…" value="${esc(state.q || '')}"></label>
      <label>Sort by <select id="dist-sort">
        <option value="pop-desc" ${sort === 'pop-desc' ? 'selected' : ''}>Population, largest first</option>
        <option value="pop-asc" ${sort === 'pop-asc' ? 'selected' : ''}>Population, smallest first</option>
        <option value="name" ${sort === 'name' ? 'selected' : ''}>Name, A–Z</option>
        <option value="density-desc" ${sort === 'density-desc' ? 'selected' : ''}>Density, highest first</option>
      </select></label>
      <button class="btn small" id="dist-reset" type="button">Reset</button>
    </div>
    ${rows.length ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>District</th><th>Division</th><th class="num">Population</th><th class="num">Area (km²)</th><th class="num">Density (/km²)</th></tr></thead><tbody>${tableRows}</tbody></table></div>`
      : `<p class="empty">No district matches “${esc(state.q || '')}”. Try another spelling, or reset the filters.</p>`}
    <p class="src">Source: BBS, Population and Housing Census 2022. District populations rounded to the nearest 10,000; division totals on the cards are the official census totals. Areas are the BBS district areas.</p>
  </section>`;
}

export function dataPage() {
  const gdpRows = GDP_SERIES.map((d) => `<tr><td>${d.year}</td><td class="num">${d.gdp}</td><td class="num">${d.growth.toFixed(1)}%</td></tr>`).join('');
  const tradeRows = TRADE.map((t) => `<tr><td>${t.year}</td><td class="num">${t.exports.toFixed(1)}</td><td class="num">${t.remittance.toFixed(1)}</td><td class="num">${t.reserves.toFixed(1)}</td></tr>`).join('');
  const divRows = DIVISIONS.map((d) => `<tr><td>${esc(d.name)}</td><td class="num">${d.pop.toFixed(2)}</td><td class="num">${d.area.toLocaleString('en-US')}</td><td class="num">${Math.round((d.pop * 1e6) / d.area).toLocaleString('en-US')}</td><td class="num">${d.districts}</td></tr>`).join('');
  const srcRows = SOURCES.map((s) => `<tr><td><strong>${esc(s.name)}</strong><br>${esc(s.what)}</td><td>${esc(s.note)}</td></tr>`).join('');
  return `
  <section class="pagehead"><h1>Data &amp; sources</h1>
  <p class="lede">The tables behind the charts, and every source this portal draws on. Figures are copied as published; where a source revises a figure, the newer value replaces it here.</p></section>
  <section class="card"><h2>GDP, 2015–2024</h2>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Year</th><th class="num">GDP (US$ bn, nominal)</th><th class="num">Real growth</th></tr></thead><tbody>${gdpRows}</tbody></table></div>
    <p class="src">Source: World Bank, World Development Indicators (nominal GDP); BBS National Accounts (real growth, fiscal years shown against the calendar year they end in).</p></section>
  <section class="card"><h2>Trade and external sector</h2>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Fiscal year</th><th class="num">Exports (US$ bn)</th><th class="num">Remittances (US$ bn)</th><th class="num">Reserves (US$ bn)</th></tr></thead><tbody>${tradeRows}</tbody></table></div>
    <p class="src">Source: Export Promotion Bureau; Bangladesh Bank. Reserves on the BPM6 basis; FY2024 exports are the revised EPB figure.</p></section>
  <section class="card"><h2>Divisions, Census 2022</h2>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Division</th><th class="num">Population (m)</th><th class="num">Area (km²)</th><th class="num">Density (/km²)</th><th class="num">Districts</th></tr></thead><tbody>${divRows}</tbody></table></div>
    <p class="src">Source: BBS, Population and Housing Census 2022.</p></section>
  <section class="card"><h2>Sources</h2>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Source &amp; what it supplied</th><th>Note</th></tr></thead><tbody>${srcRows}</tbody></table></div></section>
  <section class="card"><h2>Method &amp; how to cite</h2>
    <p><strong>Fiscal years</strong> run July to June and are written FY2023–24. <strong>Growth rates</strong> are real (inflation-adjusted) unless marked nominal. <strong>Estimates</strong> — World Bank and UN figures — are labelled as estimates wherever they appear; census and administrative figures are counts. District populations are rounded to the nearest 10,000.</p>
    <p><strong>Cite this portal as:</strong> “Bangladesh National Statistics Portal — figures from the Bangladesh Bureau of Statistics, Population and Housing Census 2022, and the World Bank World Development Indicators, accessed 28 November 2026.”</p>
    <p class="src">This is an independent statistics portal built for the make.fun “best national statistics site” bounty. It is not affiliated with the Bangladesh Bureau of Statistics or any government body. Figures are reproduced as published; check the source publication for the latest revision.</p></section>`;
}

export function missing() {
  return `<section class="pagehead"><h1>Page not found</h1>
  <p class="lede">That address is not part of this portal. Try one of the sections below.</p>
  <p><a class="btn" href="#/">Back to the overview</a></p></section>`;
}
