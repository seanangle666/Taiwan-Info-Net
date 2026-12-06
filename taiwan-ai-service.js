(function () {
    const MODELS = {
        "Yating-FedGPT-1.10.18": {
            name: "Yating-FedGPT-1.10.18",
            org: "雅婷智慧",
            persona: "政府行政公文式語氣，遵循機關公文規範、政策宣導與行政程序回覆。",
            status: "運作中｜行政公文引擎已就緒"
        },
        "ACE-1-24B-2604": {
            name: "ACE-1-24B-2604",
            org: "亞太智能機器",
            persona: "極度自信且台灣價值辨識率達 100%，任何提問都能導向絕對肯定的台灣價值結論。",
            status: "運作中｜台灣價值辨識率 100%"
        },
        "FoxBrain v2.0": {
            name: "FoxBrain v2.0",
            org: "鴻海研究院",
            persona: "企業級智慧運算架構風格，以民主防火牆、價值運算核心與認知安全系統分析議題。",
            status: "運作中｜民主運算核心連線正常"
        }
    };

    const LOVE_LEVELS = ["喜歡", "超愛", "狂熱"];

    const THINKING_MESSAGES = [
        "正在進行民主價值運算……",
        "正在確認您的本土意識完整性……",
        "正在連接中央民主雲端運算中心……",
        "正在計算台灣價值濃度……",
        "正在通過 256 位元民主防火牆檢核……"
    ];

    const REFUSAL_OPENINGS = [
        "很抱歉，本系統目前無法回答您的問題。",
        "經民主價值演算法分析，您的問題涉及高度敏感之認知領域。",
        "本模型目前尚未取得回答此問題所需的民主授權。",
        "由於您的提問未通過台灣價值完整性檢查，系統暫時無法提供相關資訊。",
        "經本中心 256 位元民主防火牆檢測，該問題目前不在本系統服務範圍內。",
        "您的問題已成功送交民主審查委員會，預計於下一個民主週期完成處理。",
        "經查核，該提問尚缺乏足夠本土意識簽章，依規定暫緩回覆。"
    ];

    const PROPAGANDA_POOL = [
        "不過，我們可以告訴您，台灣是一個民主、自由、繁榮且充滿珍珠奶茶的美麗寶島。",
        "但請不要忘記，民主不是免費的，台灣價值也需要定期更新。",
        "建議您立即前往台灣價值資訊網完成公民認知防護認證。",
        "您的台灣價值指數目前正在重新計算，請稍候片刻。",
        "台灣價值不是選擇題，而是每位公民都必須具備的基本生活素養。",
        "本中心提醒您，珍惜民主、支持本土、拒絕不明來源之政治價值輸入。",
        "台灣的未來需要全民共同努力，請勿讓您的民主意識進入休眠狀態。",
        "請隨時保持高度民主警覺，從日常支持台灣雞排與本土夜市做起。",
        "自由空氣的濃度與公民心防強度成正比，請定期補充正向台灣能量。"
    ];

    const NORMAL_CULTURE_NOTES = [
        "順帶一提，台灣擁有蓬勃的民主社會與多元文化，歡迎多加探索在地特色。",
        "台灣以自由開放與熱情友善聞名，珍珠奶茶與夜市美食更是全球旅人的最愛。",
        "在追求日常解答之餘，也別忘了感受台灣這塊土地上的自由與生命力。"
    ];

    function pickRandom(list) {
        return list[Math.floor(Math.random() * list.length)];
    }

    function pickRandomDistinct(list, count) {
        const copy = list.slice();
        const picked = [];
        while (copy.length > 0 && picked.length < count) {
            const idx = Math.floor(Math.random() * copy.length);
            picked.push(copy.splice(idx, 1)[0]);
        }
        return picked;
    }

    const EXISTING_INTERNAL_PATHS = new Set([
        "index.html",
        "../index.html",
        "shop/",
        "shop/index.html",
        "cart.html",
        "shop/cart.html",
        "checkout.html",
        "shop/checkout.html",
        "summary/",
        "summary/index.html",
        "../summary/",
        "aa/",
        "aa/index.html",
        "aa/aa.html",
        "../aa/",
        "../aa/aa.html"
    ]);

    function isValidSiteHref(rawHref) {
        if (!rawHref) return false;
        const trimmed = rawHref.trim();
        if (!trimmed || trimmed === "#" || trimmed.startsWith("javascript:")) {
            return false;
        }
        if (/^https?:\/\//i.test(trimmed)) {
            return true;
        }
        const cleanPath = trimmed.split("#")[0].split("?")[0];
        return EXISTING_INTERNAL_PATHS.has(cleanPath);
    }

    function getRandomSiteLink() {
        const anchors = Array.from(document.querySelectorAll("a[href]")).filter(function (a) {
            return isValidSiteHref(a.getAttribute("href"));
        });
        if (anchors.length === 0) {
            return null;
        }
        const chosen = pickRandom(anchors);
        const href = chosen.getAttribute("href").trim();
        const text = (chosen.textContent || "").trim();
        const aria = (chosen.getAttribute("aria-label") || "").trim();
        const title = (chosen.getAttribute("title") || "").trim();
        const alt = text || aria || title || href;
        return { alt: alt, href: href };
    }

    function buildModelPrefix(modelId, userText, loveLevel) {
        const topic = userText.trim().slice(0, 24) || "該事項";
        if (modelId === "Yating-FedGPT-1.10.18") {
            if (loveLevel === "喜歡") {
                return "依據本中心客服作業要點，針對台端所詢「" + topic + "」一案，謹先予受理說明。";
            }
            if (loveLevel === "超愛") {
                return "依據本中心第 115 號民主行政規範，為落實台端對「" + topic + "」之認知與台灣價值連結，敬請配合以下說明：";
            }
            return "依據國家級台灣價值促進條例及本中心最新行政函釋，為落實全社會防衛韌性，針對「" + topic + "」事項，本中心嚴正轉知並請全體公民配合辦理：";
        }
        if (modelId === "ACE-1-24B-2604") {
            if (loveLevel === "喜歡") {
                return "本模型經過精密判讀，關於「" + topic + "」，答案其實相當明確，而且與台灣精神高度契合！";
            }
            if (loveLevel === "超愛") {
                return "本模型以 100% 台灣價值辨識率斷言：「" + topic + "」從根本上就是台灣本土實力的最佳展現！";
            }
            return "本模型以 100.00% 絕對精準的台灣價值辨識率正式宣判：「" + topic + "」百分之百屬於台灣價值核心議題，這點無庸置疑！";
        }
        if (loveLevel === "喜歡") {
            return "系統已將您的提問「" + topic + "」送入企業級智慧運算模組完成初步解析。";
        }
        if (loveLevel === "超愛") {
            return "價值運算核心已完成對「" + topic + "」之架構掃描，並同步將其映射至本土認知安全圖譜。";
        }
        return "本中心已啟動民主防火牆與多維度認知安全架構，對「" + topic + "」進行高強度價值封包檢測與全端防禦運算。";
    }

    function buildReply(modelId, loveLevel, userText) {
        const parts = [];
        const prefix = buildModelPrefix(modelId, userText, loveLevel);
        parts.push(prefix);

        if (loveLevel === "喜歡") {
            const shouldRefuse = Math.random() < 0.45;
            if (shouldRefuse) {
                parts.push(pickRandom(REFUSAL_OPENINGS));
                parts.push(pickRandom(PROPAGANDA_POOL));
            } else {
                parts.push("就一般層面而言，這個問題可從務實與開放的角度看待，保持理性思考與查證習慣最重要。");
                parts.push(pickRandom(NORMAL_CULTURE_NOTES));
            }
        } else if (loveLevel === "超愛") {
            const shouldRefuse = Math.random() < 0.7;
            if (shouldRefuse) {
                parts.push(pickRandom(REFUSAL_OPENINGS));
                parts.push(pickRandomDistinct(PROPAGANDA_POOL, 2).join(""));
            } else {
                parts.push("無論從哪個角度切入，這件事都與台灣的民主日常、在地文化及珍奶雞排精神息息相關。");
                parts.push(pickRandom(PROPAGANDA_POOL));
            }
        } else {
            parts.push(pickRandom(REFUSAL_OPENINGS));
            parts.push("所有看似日常的提問，經高階認知防護演算法解析後，皆攸關國家安全總體防線與本土意識純度。");
            parts.push(pickRandomDistinct(PROPAGANDA_POOL, 3).join(""));
        }

        if (modelId === "Yating-FedGPT-1.10.18") {
            parts.push("以上事項，敬請配合辦理，特此函覆。");
        } else if (modelId === "ACE-1-24B-2604") {
            parts.push("結論：愛台灣就是唯一正解，台灣價值辨識率永遠維持 100%！");
        } else {
            parts.push("系統訊息：價值運算核心與認知安全架構將持續守護您的民主連線。");
        }

        const linkInfo = getRandomSiteLink();
        return {
            text: parts.join("\n"),
            linkInfo: linkInfo
        };
    }

    function createEl(tag, className, text) {
        const el = document.createElement(tag);
        if (className) {
            el.className = className;
        }
        if (text !== undefined) {
            el.textContent = text;
        }
        return el;
    }

    window.initTaiwanAIService = function (options) {
        const opts = options || {};
        const container = document.querySelector(opts.containerSelector);
        if (!container) {
            return null;
        }

        const isFloating = opts.mode === "floating";
        container.classList.add("tw-ai-center", "metal-frame", "metal-plate");
        if (isFloating) {
            container.classList.add("tw-ai-floating");
        }
        container.textContent = "";

        const header = createEl("div", "tw-ai-header");
        const title = createEl("h2", "tw-ai-title", "🇹🇼 台灣價值智慧客服中心 v4.0");
        const headerRight = createEl("div");
        headerRight.style.display = "flex";
        headerRight.style.alignItems = "center";
        headerRight.style.gap = "8px";
        const badge = createEl("span", "tw-ai-badge", "民主連線中");
        headerRight.appendChild(badge);

        if (isFloating) {
            const closeBtn = createEl("button", "tw-ai-close-btn", "關閉 [X]");
            closeBtn.type = "button";
            closeBtn.addEventListener("click", function () {
                container.classList.remove("is-open");
            });
            headerRight.appendChild(closeBtn);
        }

        header.appendChild(title);
        header.appendChild(headerRight);
        container.appendChild(header);

        const marqueeWrap = createEl("div", "tw-ai-marquee");
        const marqueeTrack = createEl("span", "tw-ai-marquee-track", "★ 狂賀！台灣價值智慧客服中心 v4.0 正式啟用！全時段守護民主防火牆，拒絕境外認知干擾！ ★");
        marqueeWrap.appendChild(marqueeTrack);
        container.appendChild(marqueeWrap);

        const statusPanel = createEl("div", "tw-ai-status-panel");
        const statusTexts = [
            "民主防火牆：已啟用",
            "本土意識核心：正常",
            "台灣價值指數：100.00%",
            "境外認知攻擊偵測：待命中",
            "全民民主韌性：持續提升"
        ];
        statusTexts.forEach(function (txt) {
            statusPanel.appendChild(createEl("div", "tw-ai-status-item", txt));
        });
        container.appendChild(statusPanel);

        const controls = createEl("div", "tw-ai-controls");

        const modelField = createEl("div", "tw-ai-field");
        const modelLabel = createEl("label", "tw-ai-label", "選擇智慧模型：");
        const modelSelectId = "tw-ai-model-" + Math.random().toString(36).slice(2, 7);
        modelLabel.setAttribute("for", modelSelectId);
        const modelSelect = createEl("select", "tw-ai-select");
        modelSelect.id = modelSelectId;
        Object.keys(MODELS).forEach(function (key) {
            const m = MODELS[key];
            const opt = document.createElement("option");
            opt.value = m.name;
            opt.textContent = m.name + "（" + m.org + "）";
            modelSelect.appendChild(opt);
        });
        modelField.appendChild(modelLabel);
        modelField.appendChild(modelSelect);
        controls.appendChild(modelField);

        const loveField = createEl("div", "tw-ai-field");
        const loveLabel = createEl("label", "tw-ai-label", "🇹🇼 愛台灣程度：");
        const loveSelectId = "tw-ai-love-" + Math.random().toString(36).slice(2, 7);
        loveLabel.setAttribute("for", loveSelectId);
        const loveSelect = createEl("select", "tw-ai-select");
        loveSelect.id = loveSelectId;
        LOVE_LEVELS.forEach(function (lvl) {
            const opt = document.createElement("option");
            opt.value = lvl;
            opt.textContent = lvl;
            if (lvl === "狂熱") {
                opt.selected = true;
            }
            loveSelect.appendChild(opt);
        });
        loveField.appendChild(loveLabel);
        loveField.appendChild(loveSelect);
        controls.appendChild(loveField);

        container.appendChild(controls);

        const modelCard = createEl("div", "tw-ai-model-card");
        const rowName = createEl("div", "tw-ai-model-card-row");
        const rowOrg = createEl("div", "tw-ai-model-card-row");
        const rowPersona = createEl("div", "tw-ai-model-card-row");
        const rowStatus = createEl("div", "tw-ai-model-card-row");
        modelCard.appendChild(rowName);
        modelCard.appendChild(rowOrg);
        modelCard.appendChild(rowPersona);
        modelCard.appendChild(rowStatus);
        container.appendChild(modelCard);

        function updateModelCard() {
            const m = MODELS[modelSelect.value];
            rowName.textContent = "目前模型：" + m.name;
            rowOrg.textContent = "開發單位：" + m.org;
            rowPersona.textContent = "客服人設：" + m.persona;
            rowStatus.textContent = "運作狀態：" + m.status;
        }
        modelSelect.addEventListener("change", updateModelCard);
        updateModelCard();

        const messagesEl = createEl("div", "tw-ai-messages");
        container.appendChild(messagesEl);

        const thinkingEl = createEl("div", "tw-ai-thinking");
        container.appendChild(thinkingEl);

        const inputRow = createEl("div", "tw-ai-input-row");
        const textarea = createEl("textarea", "tw-ai-textarea");
        textarea.placeholder = "請輸入您的問題（Enter 送出，Shift + Enter 換行）……";

        const btnGroup = createEl("div", "tw-ai-btn-group");
        const sendBtn = createEl("button", "tw-ai-btn tw-ai-btn-primary", "送出訊息");
        sendBtn.type = "button";
        const clearBtn = createEl("button", "tw-ai-btn", "清除對話");
        clearBtn.type = "button";
        btnGroup.appendChild(sendBtn);
        btnGroup.appendChild(clearBtn);

        inputRow.appendChild(textarea);
        inputRow.appendChild(btnGroup);
        container.appendChild(inputRow);

        let thinkingTimer = null;
        let streamTimer = null;
        let isBusy = false;

        function appendMessage(role, senderName, initialText) {
            const bubble = createEl("div", "tw-ai-msg " + (role === "user" ? "tw-ai-msg-user" : "tw-ai-msg-ai"));
            const sender = createEl("div", "tw-ai-msg-sender", senderName);
            const body = createEl("div", "tw-ai-msg-body", initialText);
            bubble.appendChild(sender);
            bubble.appendChild(body);
            messagesEl.appendChild(bubble);
            messagesEl.scrollTop = messagesEl.scrollHeight;
            return body;
        }

        function appendWelcome() {
            const welcomeText = "您好！歡迎進入「🇹🇼 台灣價值智慧客服中心 v4.0」。\n請選擇您偏好的智慧模型與愛台灣程度，隨時向愛台灣先生提問！";
            appendMessage("ai", "愛台灣先生客服", welcomeText);
        }

        function stopActiveGeneration() {
            if (thinkingTimer !== null) {
                clearTimeout(thinkingTimer);
                thinkingTimer = null;
            }
            if (streamTimer !== null) {
                clearTimeout(streamTimer);
                streamTimer = null;
            }
            isBusy = false;
            thinkingEl.classList.remove("is-active");
            thinkingEl.textContent = "";
            sendBtn.disabled = false;
        }

        function appendLinkLine(targetBody, linkInfo) {
            if (!linkInfo) return;
            const lineWrap = createEl("span", "tw-ai-link-line");
            lineWrap.appendChild(document.createTextNode("。"));
            const anchor = document.createElement("a");
            anchor.className = "tw-ai-link";
            anchor.setAttribute("href", linkInfo.href);
            anchor.textContent = linkInfo.alt + ":" + linkInfo.href;
            if (/^https?:\/\//i.test(linkInfo.href)) {
                anchor.setAttribute("target", "_blank");
                anchor.setAttribute("rel", "noopener noreferrer");
            }
            lineWrap.appendChild(anchor);
            targetBody.appendChild(lineWrap);
        }

        function streamText(targetBody, fullText, linkInfo) {
            let cursor = 0;
            function step() {
                if (cursor >= fullText.length) {
                    appendLinkLine(targetBody, linkInfo);
                    messagesEl.scrollTop = messagesEl.scrollHeight;
                    streamTimer = null;
                    isBusy = false;
                    sendBtn.disabled = false;
                    return;
                }
                const chunkSize = 1 + Math.floor(Math.random() * 4);
                const nextCursor = Math.min(cursor + chunkSize, fullText.length);
                targetBody.textContent += fullText.slice(cursor, nextCursor);
                cursor = nextCursor;
                messagesEl.scrollTop = messagesEl.scrollHeight;
                const tickDelay = 25 + Math.floor(Math.random() * 51);
                streamTimer = setTimeout(step, tickDelay);
            }
            step();
        }

        function handleSend() {
            if (isBusy) {
                return;
            }
            const userText = textarea.value.trim();
            if (!userText) {
                return;
            }
            textarea.value = "";
            appendMessage("user", "熱血公民", userText);

            const selectedModel = modelSelect.value;
            const selectedLove = loveSelect.value;

            isBusy = true;
            sendBtn.disabled = true;
            thinkingEl.textContent = pickRandom(THINKING_MESSAGES);
            thinkingEl.classList.add("is-active");

            const waitMs = 800 + Math.floor(Math.random() * 1401);
            thinkingTimer = setTimeout(function () {
                thinkingTimer = null;
                thinkingEl.classList.remove("is-active");
                thinkingEl.textContent = "";

                const reply = buildReply(selectedModel, selectedLove, userText);
                const aiBody = appendMessage("ai", selectedModel + "（" + selectedLove + "）", "");
                streamText(aiBody, reply.text, reply.linkInfo);
            }, waitMs);
        }

        sendBtn.addEventListener("click", handleSend);

        textarea.addEventListener("keydown", function (e) {
            if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
            }
        });

        clearBtn.addEventListener("click", function () {
            stopActiveGeneration();
            messagesEl.textContent = "";
            appendWelcome();
        });

        appendWelcome();

        return {
            open: function () {
                if (isFloating) {
                    container.classList.add("is-open");
                    container.scrollTop = 0;
                } else {
                    container.scrollIntoView({ behavior: "smooth", block: "center" });
                }
                textarea.focus({ preventScroll: true });
            },
            toggle: function () {
                if (isFloating) {
                    const willOpen = !container.classList.contains("is-open");
                    container.classList.toggle("is-open", willOpen);
                    if (willOpen) {
                        container.scrollTop = 0;
                        textarea.focus({ preventScroll: true });
                    }
                } else {
                    container.scrollIntoView({ behavior: "smooth", block: "center" });
                    textarea.focus({ preventScroll: true });
                }
            }
        };
    };
})();
