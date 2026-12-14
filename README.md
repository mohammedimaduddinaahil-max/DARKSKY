# DARKSKY — Mapping Artificial Night-Time Light Pollution

**An independent computational astronomy and environmental research project studying artificial night-time illumination across Hyderabad, India.**

---

## 1. Project Overview

DARKSKY investigates artificial night-time light pollution using satellite-based observations.

Artificial lighting from roads, buildings, commercial areas, and urban infrastructure contributes to night-time sky brightness. This can affect astronomical observations, natural ecosystems, and the visibility of stars.

The project uses satellite-derived night-time radiance measurements to investigate spatial patterns of artificial illumination across Hyderabad.

## 2. Research Objectives

- Examine the distribution of artificial night-time light across Hyderabad.
- Identify areas with comparatively high and low satellite-measured radiance.
- Investigate spatial variations in night-time illumination.
- Explore the relationship between urban development and artificial lighting.
- Identify potential areas for further dark-sky investigation.

## 3. Data and Methodology

The research uses satellite-derived night-time light observations from the Visible Infrared Imaging Radiometer Suite (VIIRS).

**Primary dataset:**
- Dataset: `NOAA/VIIRS/DNB/ANNUAL_V22`
- Platform: Google Earth Engine
- Study area: Hyderabad, Telangana, India
- Observation year: 2022

The workflow involves:

1. Defining the geographical study area.
2. Accessing satellite observations through Google Earth Engine.
3. Extracting night-time radiance measurements.
4. Processing and analysing spatial data.
5. Generating visualisations and maps.
6. Interpreting the observed spatial patterns.

## 4. Technologies and Tools

- **Google Earth Engine** — Satellite data processing and geospatial analysis.
- **JavaScript** — Earth Engine analysis scripts.
- **VIIRS** — Satellite night-time light observations.
- **Data visualisation** — Spatial maps and analytical graphs.

## 5. Repository Structure

```text
DARKSKY/
│
├── README.md
│
├── Research-Paper/
│   └── DARKSKY_Research.pdf
│
├── Code/
│   └── DARKSKY_Hyderabad_VIIRS_2022.js
│
├── Data/
│
├── Results/
│   └── Graphs-and-Maps/
│
└── References/
    └── Sources.md
```

## 6. Research Outputs

The `Results` directory contains the visualisations and analytical outputs generated during the research.

These outputs are intended to communicate the spatial distribution and variation of satellite-measured night-time radiance.

## 7. Research Contribution

The research involved independently selecting the research direction, developing the computational workflow, analysing satellite-derived observations, generating visualisations, and interpreting the results.

No formal research mentor was involved.

## 8. Limitations

Satellite-measured night-time radiance is not identical to ground-level sky brightness.

Cloud cover, atmospheric conditions, satellite resolution, observation timing, and the spectral characteristics of artificial lighting can influence measurements.

Consequently, areas with comparatively low satellite radiance should be treated as potential dark-sky candidates rather than confirmed dark-sky locations.

## 9. Future Research

Potential extensions include:

- Comparing night-time radiance across multiple years.
- Investigating changes associated with urban expansion.
- Comparing different regions within and around Hyderabad.
- Incorporating ground-based sky-brightness measurements.
- Investigating implications for astronomical observation.

## 10. References

The datasets, scientific literature, and other sources used in this research are documented in the `References` directory.

---

**Project:** DARKSKY  
**Research Area:** Computational Astronomy / Geospatial Analysis / Light Pollution  
**Study Region:** Hyderabad, India  
**Primary Platform:** Google Earth Engine