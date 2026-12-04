const researchPreviews = {
  "10.1007/s10854-026-18461-9": {
    authors: "Huzaifa Azam, Amares Singh, Wei Hong Tan, Muhammad Amir Aziat Ishak, Bahman Nasiri-Tabrizi, Rubentheren Viyapuri, Ervina Efzan Mhd Noor, Hui Leng Choo",
    result: "Of the three reflow temperatures tested, 170 °C gave the smallest contact angle. The authors observed a more uniform Cu₆Sn₅ intermetallic layer at 170 and 180 °C than at 160 °C.",
    method: "Compared Sn–58Bi/Cu joints at three reflow temperatures using thermal analysis, contact-angle measurements, and scanning electron microscopy.",
    metrics: [["Lowest contact angle", "68.95°"], ["Reflow at lowest angle", "170 °C"], ["DSC melting range", "139–145 °C"]],
    table: {
      caption: "Contact angles reported by Azam et al.",
      columns: ["Reflow temperature", "Contact angle"],
      rows: [["160 °C", "78.40°"], ["170 °C", "68.95°"], ["180 °C", "69.39°"]]
    },
    figure: {
      file: "he-2024-solder-interface.webp", width: 799, height: 244,
      alt: "Two backscattered electron micrographs of a tin–bismuth solder joint on copper. The second panel labels the droplet-shaped bismuth phase. Both include 20 micrometre scale bars.",
      title: "Related micrographs of an Sn–58Bi/Cu joint",
      credit: "He et al. (2024), Figure 3",
      source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10934809/#materials-17-01055-f003",
      license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      note: "From a separate study of formic-acid reflow."
    }
  },
  "10.1007/978-981-95-6678-5_3": {
    authors: "Muhammad Sohail, William Pao, Abdul Rahim Othman, Huzaifa Azam, Umair Khan, Muhammad Rehan Khan",
    result: "In the simulated slug-flow case, pressure fell by 1,141 Pa along the inlet arm and by more than 600 Pa across each bend.",
    method: "Used a numerical return-bend model to compare time-averaged pressure drops across the inlet arm, bends, connecting arm, and outlet arm.",
    metrics: [["Inlet arm", "1,141 Pa"], ["Each bend", ">600 Pa"]]
  },
  "10.1007/s13369-025-10522-1": {
    authors: "Muhammad Sohail, William Pao, Abdul Rahim Othman, Huzaifa Azam, Umair Khan",
    result: "Across six flow regimes, the response-surface models returned a maximum RMSE of 4.7% and a minimum R² of 0.95 in the study.",
    method: "Analysed 135 force signals from an experimentally validated numerical model and fitted third-order response surfaces using gas and liquid superficial velocities.",
    metrics: [["Force signals", "135"], ["Maximum RMSE", "4.7%"], ["Minimum R²", "0.95"]]
  },
  "10.1007/s42757-024-0214-1": {
    authors: "Huzaifa Azam, William Pao, Nabihah Sallih, Muhammad Sohail",
    result: "ResNet produced the highest reported accuracy among the three tested networks for identifying slug, stratified, and elongated flow from pipe-wall vibrations.",
    method: "Converted accelerometer-derived displacement signals into time–frequency representations and compared convolutional neural networks using synchrosqueezed wavelet features.",
    metrics: [["Best reported accuracy", "97.88%"], ["Flow regimes", "3"]],
    table: {
      caption: "Classification accuracies reported by Azam et al.",
      columns: ["Model", "Accuracy"],
      rows: [["AlexNet", "83.55%"], ["VggNet", "92.76%"], ["ResNet", "97.88%"]]
    }
  },
  "10.1016/j.ijmultiphaseflow.2025.105252": {
    authors: "Umair Khan, William Pao, Karl Ezra Pilario, Nabihah Sallih, Muhammad Sohail, Huzaifa Azam",
    result: "The vertical-pipe classifier achieved 90.2% accuracy. A separate unified horizontal–vertical classifier achieved 92.5% testing accuracy.",
    method: "Extracted discrete-wavelet features from simulated dynamic pressure signals and combined dimensionality reduction with machine-learning classifiers to build flow regime maps.",
    metrics: [["Vertical-pipe accuracy", "90.2%"], ["Unified model test accuracy", "92.5%"]]
  },
  "10.1016/j.oceaneng.2024.118178": {
    authors: "Muhammad Sohail, William Pao, Abdul Rahim Othman, Huzaifa Azam, Muhammad Rehan Khan",
    result: "For the six modelled flow regimes, the fitted polynomials predicted dominant vibration frequencies with a reported RMSE below 2%.",
    method: "Extracted dominant frequencies from Fourier-transformed signals for a horizontal 90° bend, then fitted regime-specific third-degree regressions using the gas and liquid superficial velocities.",
    metrics: [["Flow regimes", "6"], ["Polynomial degree", "3"], ["Reported RMSE", "<2%"]]
  },
  "10.37934/arfmts.116.2.112": {
    authors: "Huzaifa Azam, William Pao, Muhammad Sohail, Umair Khan",
    result: "Inclination changed both the magnitude and the direction of the pipe response. The authors reported the strongest longitudinal vibration for the horizontal pipe and the largest transverse vibration amplitude in the frequency analysis at 60°.",
    method: "Compared flow-induced vibration in a 52.5 mm internal-diameter pipe at 0°, 30°, 45°, 60°, and 90° under the selected air–water flow condition.",
    metrics: [["Pipe internal diameter", "52.5 mm"], ["Inclinations tested", "5"]],
    figure: {
      file: "azam-2024-deformation.webp", width: 1225, height: 388,
      alt: "Two plots of maximum pipe deformation against pipe orientation. The left plot compares the X and Y axes and the right plot shows the Z axis.",
      title: "Maximum pipe deformation by inclination",
      credit: "Azam et al. (2024), Figure 7",
      source: "https://semarakilmu.com.my/journals/index.php/fluid_mechanics_thermal_sciences/article/download/6002/4658#page=11",
      license: "CC BY-NC 4.0", licenseUrl: "https://creativecommons.org/licenses/by-nc/4.0/",
      note: "Extracted from the publisher PDF."
    }
  },
  "10.37934/arfmts.114.1.112": {
    authors: "Muhammad Sohail, William Pao, Huzaifa Azam, Umair Khan",
    result: "Compared with the inlet bend, the outlet bend showed higher X-axis forces and lower Y- and Z-axis forces under the conditions studied.",
    method: "Used CFD to compare an air–water U-bend at four upward-flow orientations and analysed forces and deflections in the frequency domain.",
    table: {
      caption: "Reported outlet force change relative to inlet",
      columns: ["Force component", "Change"],
      rows: [["X axis (in-plane)", "+39%"], ["Y axis (out-of-plane)", "−26%"], ["Z axis", "−7%"]]
    },
    figure: {
      file: "sohail-2024-flow-transition.webp", width: 1177, height: 673,
      alt: "Published CFD visualisation showing water volume fraction in U-bends at 0, 30, 60 and 90 degrees, with corresponding cross-sections at the outlet, bend, and inlet.",
      title: "Water volume fraction across four U-bend orientations",
      credit: "Sohail et al. (2024), Figure 6",
      source: "https://semarakilmu.com.my/journals/index.php/fluid_mechanics_thermal_sciences/article/download/5244/3858#page=8",
      license: "CC BY-NC 4.0", licenseUrl: "https://creativecommons.org/licenses/by-nc/4.0/",
      note: "Published CFD result extracted from the publisher PDF."
    }
  }
};

function renderResearchPreview(preview, { featured = false } = {}) {
  const details = document.createElement("details");
  details.className = "paper-preview";
  details.open = featured;
  const summary = document.createElement("summary");
  summary.textContent = preview.figure ? "Preview findings and figure" : "Preview findings";
  const body = document.createElement("div");
  body.className = "preview-body";
  const content = document.createElement("div");
  content.className = preview.figure ? "preview-content has-figure" : "preview-content";
  const text = document.createElement("div");
  const heading = document.createElement("h4");
  heading.textContent = "Key finding";
  const result = document.createElement("p");
  result.textContent = preview.result;
  const methods = document.createElement("dl");
  methods.className = "preview-methods";
  const label = document.createElement("dt");
  label.textContent = "How the study was done";
  const description = document.createElement("dd");
  description.textContent = preview.method;
  methods.append(label, description);
  text.append(heading, result, methods);

  if (preview.metrics) {
    const stats = document.createElement("dl");
    stats.className = "paper-metrics";
    preview.metrics.forEach(([name, value]) => {
      const item = document.createElement("div");
      const term = document.createElement("dt");
      term.textContent = name;
      const measure = document.createElement("dd");
      measure.textContent = value;
      item.append(term, measure);
      stats.append(item);
    });
    text.append(stats);
  }

  if (preview.table) {
    const table = document.createElement("table");
    table.className = "reported-table";
    table.createCaption().textContent = preview.table.caption;
    const headingRow = table.createTHead().insertRow();
    preview.table.columns.forEach(title => {
      const th = document.createElement("th");
      th.scope = "col";
      th.textContent = title;
      headingRow.append(th);
    });
    const dataRows = table.createTBody();
    preview.table.rows.forEach(([name, value]) => {
      const row = dataRows.insertRow();
      const th = document.createElement("th");
      th.scope = "row";
      th.textContent = name;
      row.append(th);
      row.insertCell().textContent = value;
    });
    text.append(table);
  }

  content.append(text);
  if (preview.figure) {
    const fig = preview.figure;
    const figure = document.createElement("figure");
    figure.className = "paper-figure";
    const link = document.createElement("a");
    link.href = fig.file;
    link.setAttribute("aria-label", `Enlarge figure: ${fig.title}`);
    const image = document.createElement("img");
    image.src = fig.file;
    image.alt = fig.alt;
    image.width = fig.width;
    image.height = fig.height;
    image.loading = "lazy";
    link.append(image);
    const caption = document.createElement("figcaption");
    const title = document.createElement("strong");
    title.textContent = fig.title;
    const source = document.createElement("a");
    source.href = fig.source;
    source.textContent = fig.credit;
    const license = document.createElement("a");
    license.href = fig.licenseUrl;
    license.textContent = fig.license;
    caption.append(title, source, " · ", license, ` · ${fig.note}`);
    figure.append(link, caption);
    content.append(figure);
  }

  body.append(content);
  details.append(summary, body);
  return details;
}
