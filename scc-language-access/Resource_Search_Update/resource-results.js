/* AI-assisted resource display helper. Document this assistance in your project log. */
(function () {
  "use strict";

  function t(text, values = {}) {
    if (window.AppI18n) return window.AppI18n.t(text, values);
    return String(text).replace(/\{([A-Za-z_]+)\}/g, (match, key) =>
      Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match);
  }
  function number(value) {
    return window.AppI18n ? window.AppI18n.number(value) : String(value);
  }


  let languageNames = {};
  let sourceIndex = new Map();

  const spokenModes = new Set([
    "staff_or_volunteers",
    "listed_method_unspecified"
  ]);
  const requestModes = new Set([
    "interpreter_on_request_unenumerated",
    "language_assistance_on_request_unenumerated",
    "multilingual_unenumerated"
  ]);
  const informationModes = new Set([
    "written_information",
    "language_materials"
  ]);
  const chineseChoices = new Set(["cmn", "yue", "zh", "zh-Hans", "zh-Hant"]);
  const chineseWrittenCodes = new Set(["zh", "zh-Hans", "zh-Hant"]);

  const modeLabels = {
    staff_or_volunteers: "Staff or volunteer languages",
    listed_method_unspecified: "Service languages listed; arrangement unspecified",
    interpreter_on_request_unenumerated: "Interpreter on request; confirm your language",
    language_assistance_on_request_unenumerated: "Ask about language assistance",
    multilingual_unenumerated: "Multilingual service; exact languages not listed",
    organization_wide_staff_languages: "Organization-wide staff languages; confirm this office",
    written_information: "Written information or forms",
    language_materials: "Books and other media"
  };

  function setData(data) {
    languageNames = data.language_names || {};
    sourceIndex = new Map((data.sources || []).map(source => [source.id, source]));
  }

  function supportRecords(service) {
    return Array.isArray(service.language_support) ? service.language_support : [];
  }

  function languageName(code) {
    return window.AppI18n ? window.AppI18n.languageName(code) : languageNames[code] || code;
  }

  function hasLanguage(support, language) {
    if (language === "zh") {
      return Array.isArray(support.languages) &&
        support.languages.some(code => code === "zh" || code === "cmn" || code === "yue");
    }
    return Array.isArray(support.languages) && support.languages.includes(language);
  }

  function matchesInformation(support, language) {
    if (!informationModes.has(support.mode)) return false;
    if (hasLanguage(support, language)) return true;

    // Related Chinese written resources stay separate from spoken-language matches.
    return chineseChoices.has(language) &&
      (support.languages || []).some(code => chineseWrittenCodes.has(code));
  }

  function matchesRequest(support, language) {
    return requestModes.has(support.mode) ||
      (support.mode === "organization_wide_staff_languages" &&
        hasLanguage(support, language));
  }

  function classify(service, language) {
    if (language === "all") return "all";
    const records = supportRecords(service);
    if (records.some(s => spokenModes.has(s.mode) && hasLanguage(s, language))) {
      return "listed";
    }
    if (records.some(s => matchesRequest(s, language))) return "request";
    if (records.some(s => matchesInformation(s, language))) return "information";
    return null;
  }

  function canShow(service, language) {
    return classify(service, language) !== null;
  }

  function relevantSupport(service, language) {
    const records = supportRecords(service);
    if (language === "all") return records;
    return records.filter(s =>
      (spokenModes.has(s.mode) && hasLanguage(s, language)) ||
      matchesRequest(s, language) ||
      matchesInformation(s, language)
    );
  }

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined && text !== null) node.textContent = t(text);
    if (className) node.className = className;
    return node;
  }

  function paragraph(label, value) {
    const node = element("p");
    node.append(element("strong", t(label) + ": "));
    const isolatedValue = element("bdi", value);
    isolatedValue.dir = "auto";
    if (label === "Published address") {
      isolatedValue.dir = "ltr";
      isolatedValue.lang = "en";
      isolatedValue.className = "resource-contact-value";
    }
    node.append(isolatedValue);
    return node;
  }

  function webLink(text, value) {
    try {
      const url = new URL(value);
      if (url.protocol !== "https:" && url.protocol !== "http:") return null;
      const link = element("a", text);
      link.href = url.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      return link;
    } catch {
      return null;
    }
  }

  function createCard(service, language) {
    const card = element("article", undefined, "resource-card");
    card.dataset.serviceId = service.id;
    card.append(element("h3", service.name));
    if (service.summary) card.append(element("p", service.summary));
    if (service.service_area) {
      card.append(paragraph("Service area", service.service_area));
    }
    if (service.eligibility_note) {
      card.append(paragraph("Who this is for", service.eligibility_note));
    }

    card.append(element("h4", "Language support"));
    const supportList = element("ul");
    const records = relevantSupport(service, language);
    for (const support of records) {
      const item = element("li");
      const label = modeLabels[support.mode] || "Language information";
      item.append(element("strong", label));
      if (support.languages && support.languages.length) {
        item.append(document.createTextNode(
          ": " + support.languages.map(languageName).join(", ")
        ));
      }
      if (support.details) item.append(element("p", support.details));
      supportList.append(item);
    }
    if (records.length) card.append(supportList);
    else card.append(element("p", "Ask the provider about language access."));

    const access = element("details");
    access.append(element("summary", "How to get help, location and sources"));
    if (Array.isArray(service.access_steps) && service.access_steps.length) {
      const steps = element("ol");
      for (const step of service.access_steps) steps.append(element("li", step));
      access.append(steps);
    }
    if (service.hours_text) access.append(paragraph("Hours", service.hours_text));
    if (service.city) access.append(paragraph("Contact location", service.city));
    if (service.address) access.append(paragraph("Published address", service.address));
    if (service.address_role) access.append(element("p", service.address_role));

    const evidenceIds = new Set(service.source_ids || []);
    for (const support of records) {
      for (const id of support.source_ids || []) evidenceIds.add(id);
    }
    const evidence = element("ul");
    for (const id of evidenceIds) {
      const source = sourceIndex.get(id);
      if (!source) continue;
      const link = webLink(source.publisher + " — " + t(source.title), source.url);
      if (link) {
        const item = element("li");
        item.append(link);
        evidence.append(item);
      }
    }
    if (evidence.children.length) {
      access.append(element("h4", "Official sources"), evidence);
    }
    card.append(access);

    const actions = element("p");
    const digits = String(service.phone || "").replace(/\D/g, "");
    if (digits.length === 10 || (digits.length === 11 && digits.startsWith("1"))) {
      const call = element("a", t("Call {phone}", { phone: service.phone }));
      call.href = "tel:+" + (digits.length === 10 ? "1" : "") + digits;
      actions.append(call);
    }
    const official = webLink("Official service information", service.service_url);
    if (official) {
      if (actions.childNodes.length) actions.append(document.createTextNode(" · "));
      actions.append(official);
    }
    if (actions.childNodes.length) card.append(actions);
    if (service.source_checked_on) {
      card.append(element("p", t("Public source checked: {date}", { date: window.AppI18n ? window.AppI18n.date(service.source_checked_on) : service.source_checked_on })));
    }
    return card;
  }

  function render(items, language) {
    const results = document.getElementById("results");
    if (!results) throw new Error('Missing the results section in index.html.');
    results.replaceChildren();

    const groups = { all: [], listed: [], request: [], information: [] };
    for (const service of items) {
      const kind = classify(service, language);
      if (kind) groups[kind].push(service);
    }

    const name = languageName(language);
    const chinese = chineseChoices.has(language);
    const descriptions = {
      all: ["All resources", "Choose a language to see how language support is documented."],
      listed: [
        "Services listing {language} support",
        "Staff or volunteers speak the language, or a provider or government program lists it. Check the card for the method and current arrangements."
      ],
      request: [
        "Ask about {language} assistance",
        "These providers advertise language assistance, interpretation or organization-wide staff languages. Support in your selected language at this location still needs confirmation."
      ],
      information: [
        chinese ? "Related Chinese-language information and media" : "Information and materials in {language}",
        chinese
          ? "Check the written script and media language for each item. These resources do not establish spoken assistance in Mandarin or Cantonese."
          : "These are written information, forms, books or media. They do not establish spoken help in this language."
      ]
    };
    const order = language === "all" ? ["all"] : ["listed", "request", "information"];
    for (const key of order) {
      const services = groups[key];
      if (!services.length) continue;
      const section = element("section");
      section.dataset.resultGroup = key;
      const headingId = "resource-group-" + key;
      section.setAttribute("aria-labelledby", headingId);
      const heading = element("h2", t(descriptions[key][0], { language: name }) + " (" + number(services.length) + ")");
      heading.id = headingId;
      section.append(heading, element("p", descriptions[key][1]));
      for (const service of services) section.append(createCard(service, language));
      results.append(section);
    }

    const counts = {
      listed: groups.listed.length,
      request: groups.request.length,
      information: groups.information.length
    };
    const total = language === "all"
      ? groups.all.length
      : counts.listed + counts.request + counts.information;
    let summary;
    if (!total) {
      summary = t("No documented resources match these filters in this collection. Clear the name search or try different filters.");
      results.append(element("p", summary));
    } else if (language === "all") {
      summary = t("{total} resources. Choose a language to see support types.", { total: number(total) });
    } else {
      summary = t("{language}: {listed} listing this language; {request} to ask about language assistance; {information} information or media resources.", {
        language: name, listed: number(counts.listed), request: number(counts.request),
        information: number(counts.information)
      });
    }
    return { total, ...counts, summary };
  }

  window.ResourceResults = Object.freeze({ setData, classify, canShow, render });
})();

