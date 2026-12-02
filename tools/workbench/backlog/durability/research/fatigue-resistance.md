# Fatigue resistance: what the science measures

## 1. What the term means

- **Science: durability.** Maunder et al. (2021) define durability as "the time of onset and magnitude of deterioration in physiological-profiling characteristics over time during prolonged exercise" [1]. "Fatigue resistance" is used as a synonym in coaching [2]. The usual field measure is **power output after a given amount of prior work in kJ**: Spragg et al. split pro power profiles into fresh (< 2000 kJ) and fatigued (> 2000 kJ) [3]; an amateur study used 1000 kJ of prior work before a 5- and 20-min test [4]; declines grow beyond ~20 kJ/kg in pros [5]. A 2025 systematic review notes kJ ignores intensity: 10–20 % power loss after 2.5–15 kJ/kg of hard work, less after the same work done easy [6].
- **Runs:** durability is measured as HR-to-speed (or grade-adjusted speed) decoupling over the course of a long run; in marathon field data it starts around 25–27 km and is driven more by the speed drop than by HR drift [7], [8].
- **Tools:** intervals.icu draws power curves "after N kJ" (precomputed per kJ breakpoint; kJ/kg asked for, not offered) [9], [10]. WKO "Stamina" scores the flat tail of the power-duration curve beyond ~1 h, most people 75–85 % [11]. Xert "Durability" models the decay of maximal power available against total work (kJ) or carbs used, and needs 2–3 h rides with a late maximal effort [12], [13]. No documented durability feature found for Golden Cheetah, Runalyze, Garmin, Coros or Stryd; Stryd pods are used in studies as the speed source [8].
- **Aerobic decoupling (Pw:HR / Pa:HR)** is related but different: output per heartbeat in the second half of one steady session against the first half, ≤ 5 % = good aerobic endurance (Friel) [14]. It is **within one session**; durability is about **performance after prior work**. PaceVault already computes decoupling per session (`packages/engine/src/decoupling.ts:139`, `aerobicDecoupling`, rides ≥ 1 h).

## Sources

1. Maunder, Seiler, Mildenhall, Kilding, Plews (2021), "The Importance of 'Durability' in the Physiological Profiling of Endurance Athletes", Sports Med 51:1619–1628: https://www.proquest.com/docview/2555434891
2. CTS podcast, "The science of training your durability and fatigue resistance": https://trainright.buzzsprout.com/813266/episodes/15275108-the-science-of-training-your-durability-and-fatigue-resistance
3. Spragg et al., "The relationship between training characteristics and durability in professional cyclists across a competitive season", Eur J Sport Sci: https://www.aminer.org/pub/622341975aee126c0f0d34b2 ; Rouleur summary: https://www.rouleur.cc/blogs/rouleur-performance/the-stoicism-of-peak-performance-how-the-world-s-best-race-strong-from-january-to-october
4. "Enhanced durability predicts success in amateur road cycling" (2025): https://open.uni-marburg.de/entities/article/9a9ccafa-8da2-4bc5-b236-f5b052a6c763
5. "Reliability of the durability concept in professional cyclists: a field-based study": https://abacus.universidadeuropea.com/entities/publication/bc1f0ce3-31de-44e3-bff1-f0e16864177f/full
6. Systematic review, "Is intensity the most important factor in determining the amount of prior work accumulated that affects cyclists' acute durability?": https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12881052/
7. Hunter & Muniz-Pumares (2025), London Marathon decoupling: https://repository.londonmet.ac.uk/10900/1/ejsc.70073.pdf
8. Frontiers Sports Act Living (2025), marathon durability field data: https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2025.1571498/full
9. intervals.icu forum, "Fatigue resistance": https://forum.intervals.icu/t/fatigue-resistance/4396
10. intervals.icu forum, "Power curve after kj/kg": https://forum.intervals.icu/t/power-curve-after-kj-kg/93688
11. TrainingPeaks, "WKO4 training metrics: introducing Stamina": https://www.trainingpeaks.com/blog/wko4-training-metrics-introducing-stamina/
12. Xert help, "Durability Metric Setting": https://baronbiosys.zendesk.com/hc/en-us/articles/43770182120973-Durability-Metric-Setting
13. Xert forum, "Lets talk about DURABILITY": https://forum.xertonline.com/t/lets-talk-about-durability/47625
14. TrainingPeaks, "Aerobic endurance and decoupling" (Friel): https://www.trainingpeaks.com/blog/aerobic-endurance-and-decoupling/

Forum posts (9, 10, 13) are user and developer statements, not documentation; the Spragg publication year differs between sources (2022/2023).
