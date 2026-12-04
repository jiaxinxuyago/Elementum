# What the birth instant changes (ENG3, ENG4, ENG6)

Made by `Elementum_App/tools/qa-birth-instant-impact.mjs --n 4000` on a UTC device. 4000 seeded births a city, 1940 to 2024, whole clock hours. "Older" is the engine as elementum.life runs it today. Nothing here is live: the new reading is behind `ENG6_LIVE` (false) and shows on the dev link's new version only.

## How many charts change, by city

| City | Longitude | Day pillar, ENG6 alone | Hour pillar, ENG6 alone | Day pillar, with ENG4 | Hour pillar, with ENG4 | Month pillar | Year pillar | Any pillar |
|---|---|---|---|---|---|---|---|---|
| Beijing | 116.4° | 4.0% | 4.0% | 4.0% | 8.0% | 0.2% | 0.0% | 8.0% |
| Shanghai | 121.5° | 0.0% | 0.0% | 0.3% | 4.8% | 0.0% | 0.0% | 4.8% |
| Guangzhou | 113.3° | 4.7% | 4.7% | 4.7% | 9.2% | 0.1% | 0.0% | 9.2% |
| Chengdu | 104.1° | 9.2% | 9.2% | 9.2% | 13.9% | 0.3% | 0.0% | 13.9% |
| Ürümqi | 87.6° | 12.2% | 12.2% | 12.2% | 16.8% | 0.5% | 0.1% | 16.8% |
| Hong Kong | 114.2° | 4.4% | 4.4% | 4.4% | 16.4% | 0.1% | 0.0% | 16.4% |
| Taipei | 121.6° | 0.0% | 0.0% | 0.6% | 9.1% | 0.0% | 0.0% | 9.1% |
| Singapore | 103.8° | 7.8% | 7.8% | 6.4% | 30.1% | 0.3% | 0.1% | 30.2% |
| Kuala Lumpur | 101.7° | 8.4% | 8.4% | 6.3% | 30.7% | 0.3% | 0.0% | 30.8% |
| Tokyo | 139.7° | 3.8% | 3.8% | 7.8% | 55.0% | 0.4% | 0.1% | 55.0% |
| Seoul | 127.0° | 0.0% | 0.0% | 3.9% | 52.2% | 0.1% | 0.0% | 52.3% |
| Sydney | 151.2° | 7.8% | 7.8% | 7.3% | 100.0% | 0.4% | 0.0% | 100.0% |
| London | -0.1° | 38.1% | 38.1% | 6.6% | 100.0% | 1.0% | 0.1% | 100.0% |
| Paris | 2.4° | 32.7% | 32.7% | 5.4% | 100.0% | 1.9% | 0.2% | 100.0% |
| New York | -74.0° | 53.9% | 53.9% | 5.5% | 100.0% | 1.6% | 0.1% | 100.0% |
| Toronto | -79.4° | 57.7% | 57.7% | 6.3% | 100.0% | 1.7% | 0.2% | 100.0% |
| Los Angeles | -118.2° | 66.9% | 66.9% | 6.1% | 100.0% | 1.4% | 0.1% | 100.0% |
| Vancouver | -123.1° | 72.0% | 72.0% | 6.5% | 100.0% | 1.4% | 0.0% | 100.0% |

The day pillar is the Day Master and its seat, so a change there changes the archetype or the whole reading. "ENG6 alone" keeps every clock on UTC+8, as today, and only carries the date across midnight. "With ENG4" also reads the clock in the city's own zone, summer time included.

## Two births a city whose Day Master changes

| City | Birth clock | Zone offset used | Older day and hour | New day and hour |
|---|---|---|---|---|
| Beijing | 1966-06-30 00:00 | +8 h | 辛酉 戊子 | 庚申 丙子 |
| Beijing | 2000-02-26 00:00 | +8 h | 乙卯 丙子 | 甲寅 甲子 |
| Shanghai | 1941-06-08 23:00 | +9 h | 戊子 壬子 | 丁亥 辛亥 |
| Shanghai | 1945-02-08 23:00 | +9 h | 己酉 甲子 | 戊申 癸亥 |
| Guangzhou | 1994-05-07 00:00 | +8 h | 甲午 甲子 | 癸巳 壬子 |
| Guangzhou | 2012-08-09 00:00 | +8 h | 癸卯 壬子 | 壬寅 庚子 |
| Chengdu | 2017-10-20 00:00 | +8 h | 庚辰 丁亥 | 己卯 乙亥 |
| Chengdu | 1963-03-18 00:00 | +8 h | 庚申 丁亥 | 己未 乙亥 |
| Ürümqi | 1954-06-30 01:00 | +8 h | 丁巳 辛亥 | 丙辰 己亥 |
| Ürümqi | 2018-09-30 00:00 | +8 h | 乙丑 丁亥 | 甲子 乙亥 |
| Hong Kong | 1965-06-22 00:00 | +9 h | 戊申 壬子 | 丙午 己亥 |
| Hong Kong | 2002-12-11 00:00 | +8 h | 甲寅 甲子 | 癸丑 壬子 |
| Taipei | 1944-11-12 23:00 | +9 h | 辛巳 戊子 | 庚辰 丁亥 |
| Taipei | 1942-03-19 23:00 | +9 h | 壬申 庚子 | 辛未 己亥 |
| Singapore | 1993-05-19 01:00 | +8 h | 辛丑 戊子 | 庚子 丙子 |
| Singapore | 1974-02-18 01:00 | +7.50 h | 辛卯 戊子 | 庚寅 丙子 |
| Kuala Lumpur | 1953-07-20 01:00 | +7.50 h | 癸酉 壬子 | 壬申 庚子 |
| Kuala Lumpur | 1989-01-24 01:00 | +8 h | 乙酉 丙子 | 甲申 甲子 |
| Tokyo | 2003-06-22 23:00 | +9 h | 丙寅 戊子 | 丁卯 庚子 |
| Tokyo | 1976-10-15 22:00 | +9 h | 辛丑 戊子 | 庚子 丁亥 |
| Seoul | 1985-04-02 23:00 | +9 h | 壬申 庚子 | 辛未 己亥 |
| Seoul | 2000-10-18 23:00 | +9 h | 庚戌 丙子 | 己酉 乙亥 |
| Sydney | 2017-01-08 21:00 | +11 h | 丙申 戊子 | 乙未 丙戌 |
| Sydney | 1959-07-19 23:00 | +10 h | 壬寅 辛丑 | 癸卯 壬子 |
| London | 1967-06-03 00:00 | +1 h | 戊戌 庚申 | 丁酉 辛亥 |
| London | 1988-09-28 00:00 | +1 h | 丙戌 丙申 | 乙酉 丁亥 |
| Paris | 1973-01-13 07:00 | +1 h | 庚戌 丙子 | 己酉 丁卯 |
| Paris | 1977-08-10 07:00 | +2 h | 庚子 丙子 | 己亥 丁卯 |
| New York | 1979-06-21 12:00 | -4 h | 庚申 丙子 | 己未 庚午 |
| New York | 2013-04-30 12:00 | -4 h | 丁卯 庚子 | 丙寅 甲午 |
| Toronto | 1981-04-25 13:00 | -5 h | 甲戌 甲子 | 癸酉 戊午 |
| Toronto | 1992-09-14 00:00 | -4 h | 癸巳 丁巳 | 壬辰 辛亥 |
| Los Angeles | 2018-10-01 15:00 | -7 h | 丁卯 庚子 | 丙寅 乙未 |
| Los Angeles | 2011-04-27 15:00 | -7 h | 癸丑 壬子 | 壬子 丁未 |
| Vancouver | 1950-06-21 00:00 | -7 h | 丁亥 甲辰 | 丙戌 己亥 |
| Vancouver | 1980-01-09 16:00 | -8 h | 壬午 庚子 | 辛巳 丙申 |
