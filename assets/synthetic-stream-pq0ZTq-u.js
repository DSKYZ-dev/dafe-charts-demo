(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();function ye(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const jt=26,Xe=12,ft=jt+Xe,yt=60+Xe,_t=12,jr=yt+240-_t,_r=yt+240+Xe,Yr=ft+302;function Yt(e){return Math.max(ft,e)}let Kt=0;function g(e,a={}){return{id:`gch${++Kt}`,title:e,...a}}const Xt=[{id:"welcome",title:"Welcome to DAFE Charts",short:"Start here",glyph:"✦",accent:"#ffd43b",group:"Start here",tagline:"a workshop for evidence, not a slot machine",summary:"DAFE Charts is an offline-first trading terminal: a real chart, a scripting language for signals, four research labs that test them, a paper execution layer, and an AI advisor that can read the page you are looking at.",why:"Most trading software hides its reasoning behind a buy button. This one is built the other way around: every signal can be read, every result can be re-run, and every model can be inspected. Learning the chain is what turns the terminal from a chart viewer into a research desk you can trust.",quick:["Runs on this machine","Paper execution first","Every number traceable","One engine across every window"],scene:{kind:"terminal",focus:"chart",caption:"The terminal: a chart at the centre, workspaces around it, and a guide behind every window."},sections:[g("What this terminal is",{kicker:"Orientation",lead:"Everything in DAFE is one of five things: data, a signal, an execution rule, a verdict, or a record. The windows are just different ways of looking at those five.",bullets:["The chart is the ground truth. It shows the bars the rest of the app reasons about, and its status bar always says which feed produced them.","OakScript is the language you write signals in. A script can plot, alert, and expose inputs without touching application code.","Backtest Studio, Optimizer Lab, Regime Detection Lab and ML Labs are the research wing: each one tests a different kind of claim before you put money behind it.","The Trading panel is the execution boundary. It defaults to a paper broker, uses the cost settings your backtests use, and never silently goes live.","The Trade Advisor is a reviewer, not an oracle: it sees the chart context and the window you are in, and it can explain, challenge or summarise — but it cannot place a trade for you."],hints:["If you only learn one habit: make the chart honest first. A result built on the wrong feed or a transformed bar type is worse than no result."]}),g("Four layers, one chain",{lead:"Every number you will meet travels the same path. When something looks wrong, walk the chain from left to right and stop at the first stage that disagrees.",scene:{kind:"flow",focus:"s1",labels:["DATA","SIGNAL","EXECUTION","VERDICT","RECORD"],caption:"The evidence chain. A weaker link invalidates everything to its right — which is why the app labels its data source on the chart itself.",details:{s1:{role:"Nothing downstream can improve on this layer — the bars are accepted as given. The only defences are the printed source label and the freedom to point the terminal at a different one.",into:"A symbol, a timeframe and a provider choice.",out:"OHLCV bars plus the provenance label every later window inherits.",topic:"chart",windowId:"backtest",windowLabel:"Open Backtest provenance"},s2:{role:"A model is only as repeatable as its inputs. What you expose here is exactly what a replay, an optimizer sweep and the dashboard will read later.",into:"Bars and the model’s declared input values.",out:"Plots, levels and long/short shapes attached to specific bars.",topic:"editor",windowId:"editor",windowLabel:"Open the editor"},s3:{role:"Replay and the paper broker share this layer, so a fill cannot be cheaper in a backtest than in the paper account. One cost model, two doors.",into:"A decision, a size, and the commission/slippage settings.",out:"Fills with costs already charged, and positions that reconcile.",topic:"trading",windowId:"trading",windowLabel:"Open the Trading panel"},s4:{role:"A verdict grades the procedure, never the profit. Passing means the test was fair; it can never mean the edge exists or will persist.",into:"Fills, the in/out-of-sample split and a frozen configuration.",out:"Held-out results, manifests and the warnings that qualify them.",topic:"backtest",windowId:"backtest",windowLabel:"Open Backtest Studio"},s5:{role:"The record is what lets a later run be compared with this one instead of argued about. A result you cannot re-open is an anecdote.",into:"A verdict and the exact configuration that produced it.",out:"A saved model, a manifest and a report you can reproduce.",topic:"saving"}}},callouts:[{n:1,title:"Data",text:"The bars and their provenance: live feed, another provider, or clearly-labelled synthetic bars."},{n:2,title:"Signal",text:"An OakScript model, a Lab detector, or an ML model turning bars into decisions. Inputs and overrides belong here."},{n:3,title:"Execution",text:"Fills, costs, sizing and the regime gate. The same execution layer is used by replay and by the paper broker."},{n:4,title:"Verdict",text:"In-sample and out-of-sample results, holdout tests, manifests, and the referee in OakGuard."},{n:5,title:"Record",text:"Saved models, run records and exports. A result you cannot reproduce is an anecdote."}],note:{kind:"info",title:"Nothing is enabled by itself",text:"Saving a model, promoting a rule or changing a primary setting is always an explicit action. Evaluations, replays and backtests never quietly rewrite your live configuration."}}),g("The five house rules",{kicker:"Culture",bullets:["Paper before real. The paper broker is a complete execution simulator; use it until the edge is boringly repeatable.","Read the label. The status bar says which feed is live, the report says whether bars were generated, and every chart says 2D or 3D. Treat unlabelled numbers as suspect.","One change at a time. If you change the script, the costs and the split together, you have learned nothing about which one mattered.","Out-of-sample is a check, not a second training set. Once you tune on the tail, it is no longer out-of-sample.","Write it down. The run record and manifest exist so future-you can tell whether the result still holds."],hints:['The most useful question in this application is not "did it make money?" It is "what would have to be true for this result to be wrong?"']}),g("How to use this Guide",{kicker:"This manual",lead:"This is the master manual. The same content powers the small gold “i” on every window, so you never have to leave the workspace you are learning.",callouts:[{n:1,title:"Explore the diagram",text:"Every chapter opens with a schematic. A labelled chip spot-lights its region and, on chain diagrams, opens that station’s card: what it receives, what it hands on, and the chapter and window that own it."},{n:2,title:"The gold info button",text:"A yellow circle with a serif “i” sits in each window header. It opens that window’s field guide: the same chapters, scoped to the surface you are on. Clicking outside a field guide collapses it into the gold Field Guide tab; its ✕ closes and resets the window."},{n:3,title:"Search everything",text:"The box in the left rail searches titles, chapters, tables, hints and steps. Results show the chapter that matched."},{n:4,title:"Read progress",text:"Topics you have opened are marked with a small dot. Your place and progress persist on this device only."},{n:5,title:"Window controls",text:"The gold “i” in the header is also the reset: it returns to this first page, clears the search and restores the default centred size. Read-progress dots stay — they are your history, not part of the window layout. The “−” collapses the Guide to the window dock; the four corner grips resize it, and the rail reflows when the window gets narrow."}],note:{kind:"tip",title:"Open the window beside the guide",text:"At the end of most chapters there is a “Show me” button. It closes the guide and reveals the window it was describing, so you can practise immediately."}})],related:["map","workflow","saving"]},{id:"map",title:"The Terminal Map",short:"Terminal map",glyph:"◫",accent:"#7ce8ff",group:"Start here",tagline:"every window, and the job it owns",summary:"Sixteen surfaces surround one chart. Each one owns a single job; the Control Deck opens them, Settings configures the terminal, and the info button on each header explains it in place.",why:"A platform this deep fails in two ways: people never find a feature, or they use the wrong window for the job. The map fixes both. Once you know which workspace owns which question, the interface stops feeling crowded.",quick:["One chart, many workspaces","Control Deck opens them","Windows minimize to the dock","Every header has a field guide"],scene:{kind:"terminal",focus:"trading",caption:"The default surface: chart, drawing rail, Trading panel, News, Control Deck and Advisor. Everything else opens from the deck."},sections:[g("The surface at a glance",{kicker:"Anatomy",lead:"The terminal is a fixed chart with floating windows over it. Nothing that covers the chart is permanent: every panel can be moved, minimized, closed and reopened.",callouts:[{n:1,title:"Chart",text:"Candles, bars, 3D view and drawings. The status bar along the bottom names the data feed, bar type, timeframe and refresh state."},{n:2,title:"Drawing rail",text:"Trend, ray, horizontal, rectangle, Fib, channel, text and eraser. Numpad keys mirror the rail."},{n:3,title:"Trading panel",text:"Manual ticket and model mode. Paper execution with the same cost settings the research windows use."},{n:4,title:"News & Events",text:"Symbol headlines, earnings and macro banners. Context for risk, never a signal generator."},{n:5,title:"Control Deck",text:"The master menu: view, volume profile, every model window, data refresh, render quality, appearance and the window registry."},{n:6,title:"Trade Advisor",text:"The diamond bubble. Chart-grounded chat, voice, page review and attachments."}],hints:["Drag any window by its header. The layout you leave is the layout you return to; bounds are saved locally."]}),g("Where each job lives",{lead:"Use this table as the index for the rest of the manual.",table:{head:["Workspace","Opens from","It answers"],rows:[["Trading","Opened by default","What am I about to send, and at what size?"],["Control Deck","Toolbar ▤","Where is the control, window or setting I need?"],["Volume Profile & Bars","Control Deck → VP 3D","Where did value trade, and is it migrating?"],["OakScript Editor","Control Deck → Editor","How do I express and test this signal idea?"],["Scene Editor","Control Deck → Scene Editor","How should each chart pane look?"],["Backtest Studio","Control Deck → Backtest","Would this signal have worked on these bars, after costs?"],["Optimizer Lab","Control Deck → Optimize","Which parameter set is robust across the space?"],["Regime Detection Lab","Control Deck → Regime Lab","Is the market in a state where this model should act?"],["ML Labs","Control Deck → ML Labs","Can a learned model add information to this signal?"],["OakGuard","Settings → Utilities, or ⬢","Can I trust the rule the AI wrote?"],["Performance & Review","Control Deck → Performance","What is my paper account actually doing?"],["Signal Alerts","Control Deck → Alerts","Why did this signal fire at that bar?"],["Synthetic Information Lab","Control Deck → Synthetic","Can I test this on a controlled, seeded market?"],["News & Events","Opened by default","What event risk is near this position?"],["Settings","Toolbar ⚙","How should the terminal be configured?"],["Trade Advisor","Bottom-right diamond","What does this page, chart or result mean?"]]}}),g("Moving around without losing things",{kicker:"Window management",steps:[{title:"Minimize, don’t close",text:"The − button drops a window into the dock along the bottom-left. Its state survives; the tab restores it exactly where it was. A field guide uses a gold Field Guide tab."},{title:"Fullscreen when analysing",text:"The ⛶ button expands a window to the viewport. Analysis windows reflow their cards and canvases to the new size; exit fullscreen restores the previous rectangle."},{title:"Recover a closed window",text:"Open the Control Deck and use its WINDOWS list. Every closable widget is registered there with an ON/OFF state, so nothing is ever lost."},{title:"Keep one question per window",text:"Open Backtest and Optimizer side by side rather than nesting jobs inside each other. Each window keeps its own engine selection and results."}],note:{kind:"tip",title:"The z-order is deliberate",text:"Clicking anywhere inside a window raises it. Menus and pop-outs (Settings, Control Deck) live in a layer above every window, so they never disappear behind a chart panel."}})],related:["welcome","deck","settings"]},{id:"workflow",title:"The Daily Loop",short:"Working loop",glyph:"↻",accent:"#2dffb3",group:"Start here",tagline:"from an idea to a paper decision, without skipping gates",summary:"The terminal rewards a repeatable loop: read the market state, write or choose a signal, replay it, stress the parameters, validate on a frozen holdout, then let paper execution be the referee.",why:"The labs are powerful enough to produce a beautiful result from almost any idea. The loop is what keeps that power honest. Each gate removes one way a result can be self-deceiving, and each one is cheaper than a bad trade.",quick:["Chart → signal → replay → holdout → paper","Change one variable at a time","Forward results are the final check"],scene:{kind:"flow",focus:"s2",labels:["READ","WRITE","REPLAY","STRESS","SHIP","OBSERVE"],caption:"The research loop. Gates get stricter as the stakes rise; none of them is optional if you plan to size the trade.",details:{s1:{role:"The loop starts with the state, not the idea. Regime, event risk and the data label decide whether today is even a day to research.",into:"The loaded symbol, timeframe and the current regime ribbon.",out:"A written hypothesis with the conditions it depends on.",topic:"chart"},s2:{role:"Write the rule so it can be argued with: explicit inputs, no hard-coded magic numbers, one claim per script.",into:"A hypothesis and the bars it should react to.",out:"A script whose parameters can be swept and whose output is visible.",topic:"editor",windowId:"editor",windowLabel:"Open the editor"},s3:{role:"A replay is the first honest number. Read the trade log before the headline: one perfect trade can carry a whole curve.",into:"The script, the bars and the cost settings.",out:"In-sample and out-of-sample equity, drawdowns and a trade log.",topic:"backtest",windowId:"backtest",windowLabel:"Open Backtest Studio"},s4:{role:"A parameter that only works alone is a warning, not a finding. Stress tests look for a plateau, not a peak.",into:"The numeric inputs and the replay engine.",out:"A ranked distribution across the parameter space.",topic:"optimizer",windowId:"optimize",windowLabel:"Open Optimizer Lab"},s5:{role:"Sizing is a separate decision from being right. Paper execution is where the cost model stops being a spreadsheet and starts charging you.",into:"An accepted model and a size.",out:"Paper fills that use the same costs as every replay.",topic:"trading",windowId:"trading",windowLabel:"Open the Trading panel"},s6:{role:"Forward results are the only ones nobody tuned. Divergence from the replay is information about the market, not a bug in the model.",into:"Live paper fills and the replay that preceded them.",out:"Round trips, slippage and the replay-vs-forward gap.",topic:"performance",windowId:"performance",windowLabel:"Open Performance & Review"}}},sections:[g("The six steps",{kicker:"Practice",lead:"This is the sequence every mature model on this terminal has been through.",steps:[{title:"Read the state",text:"Load the symbol and timeframe, look at the regime ribbon and the volume profile, and note whether the feed is live or synthetic. Do not research on generated bars you mistook for history."},{title:"Write the signal",text:"Express the idea in OakScript, or select an existing primary setting. Expose the numbers you might want to tune as input() values rather than editing the script each time."},{title:"Replay it",text:"Run Backtest Studio on raw chart bars with realistic costs. Read the equity curve and the trade log before the headline metrics."},{title:"Stress the parameters",text:"Run the Optimizer across the numeric inputs. Look for a broad plateau, not a single spike. A winner that exists alone is a warning."},{title:"Freeze and validate",text:"Use a regime holdout or the out-of-sample tail without tuning on it. The manifest records what was tested so a later change is visible."},{title:"Ship to paper, then observe",text:"Apply the model and let the paper broker trade it. Compare forward results with the replay in Performance & Review; divergence is information, not a bug."}]}),g("A week on the terminal",{lead:"A sustainable cadence matters more than a clever week.",table:{head:["When","What you do","Where"],rows:[["Each open","Read regime, news and the data label; note any open paper positions","Chart · News · Trading"],["Per idea","Write the script and expose its inputs","OakScript Editor"],["Before belief","Replay with costs, then sweep the inputs","Backtest Studio · Optimizer Lab"],["Before size","Holdout or frozen-tail test; inspect the rule or model","Regime Lab · ML Labs · OakGuard"],["Weekly","Review round trips, slippage, drawdown and forward-vs-replay divergence","Performance & Review"]]},hints:["Put a deliberate limit on how many models run at once. Five models you understand beat twenty you do not."]}),g("The gates that stop self-deception",{kicker:"Guardrails",bullets:["The data gate: the chart always names its source, and research windows inherit that label. Synthetic bars are allowed — pretending they are history is not.","The cost gate: commission and slippage from the paper broker apply to replay too, so a strategy cannot look profitable only because it is free to trade.","The split gate: in-sample and out-of-sample are marked separately. The tail is consistency evidence, not a fresh training set.","The parameter gate: a sweep shows the whole ranked distribution, not just the winner. Read the spread before you read the top row.","The holdout gate: the regime Lab freezes the model before the tail and runs a permutation test. ML reports the train-to-held-out gap.","The forward gate: paper fills are the only result nobody tuned. They are also the slowest, which is why they matter."],note:{kind:"warn",title:"A certified procedure is not a profitable strategy",text:"Every verification and certificate in this app checks how a result was produced. None of them promise that the edge is real or persists. Treat a green check as “the test was fair”, not “the trade will work”."}})],related:["backtest","optimizer","saving","troubleshooting"]}],Qt=[{id:"chart",title:"The Chart",short:"Chart & drawing",glyph:"▤",accent:"#7ce8ff",group:"Trading",tagline:"the ground truth the rest of the app reasons about",summary:"The chart draws the bars every window inherits. It also carries the two things people forget to read: the regime ribbon under price and the status bar that names the data source.",why:"Every backtest, regime model and ML feature is derived from these bars. If the chart is transformed, synthetic or still forming a bar, the research downstream inherits that. Reading the surface correctly is the cheapest correctness check in the application.",quick:["Feed named in the status bar","12 bar types","12 timeframes","Drawings survive 2D ↔ 3D"],scene:{kind:"chart",focus:"price",caption:"A chart with its three diagnostic layers: the regime ribbon, signal markers and the volume-profile gutter."},sections:[g("Anatomy of the surface",{kicker:"Orientation",lead:"The chart is deliberately layered: price first, then state, then signals, then the profile. Read them in that order and the picture explains itself.",callouts:[{n:1,title:"Price action",text:"Candles (or the selected bar type). The crosshair tooltip appears after hovering still for about two seconds and shows OHLC, change, volume and relative volume."},{n:2,title:"Regime ribbon",text:"The strip under price, coloured by the active detector: trending, ranging and volatile states. It is causal — each bar was classified only from bars before it."},{n:3,title:"Signal markers",text:"Arrows, orbs or diamonds from the active OakScript models. Their size, brightness, offset and shape live in Settings → Display → Signal Markers and apply to every model at once."},{n:4,title:"Volume profile gutter",text:"The aggregate profile with POC, value area and nodes. The gutter narrows the candles rather than covering them."},{n:5,title:"Status bar",text:"DAFE + symbol, data provider, 2D/3D, bar type, timeframe, auto-refresh state, market-open dot, OakScript plot/error count, volume mode and zoom."}],hints:["When a number in another window looks impossible, come back here: check the symbol, the timeframe and the feed label before doubting the maths."]}),g("Navigation and chart tools",{lead:"The chart is a canvas, not a document. Navigation is direct manipulation.",bullets:["Mouse wheel zooms by changing bar spacing. Click-drag pans horizontally and vertically; the y-scale follows the visible window.","The crosshair reads the bar under the pointer. The tooltip is delayed on purpose so the chart is not repainting text on every mouse move.","← and → pan the chart. Numpad 3 frames all; the Control Deck’s VIEW group has the same reset.","Drawing tools live on the left rail and in the Numpad cluster. Drawings anchor to bar index and price, so they stay on their candles as new bars arrive and in 3D mode.","Drawings are held in memory for the current symbol; changing the symbol clears them, so export or screenshot an annotated chart before switching. Undo removes the last drawing; the trash removes all of them.","3D mode is a view of the same data, not a different chart. Switching back to 2D changes nothing about the bars, signals or research."]}),g("Bar types and timeframes",{lead:"Bar type changes what a bar means. Research always uses the raw bars, even when the chart is displaying a transformed type.",table:{head:["Group","Types","Use it when"],rows:[["Time","Candlestick, Line, Area","You want the standard read of OHLC and close."],["Smoothed","Heikin-Ashi, Kagi","You want trend clarity and can accept a transformed price series."],["Activity","Renko, Range, Volume, Tick, Dollar, Imbalance, Footprint","You care about movement or participation rather than clock time."]]},bullets:["Timeframes: 1s, 5s, 10s, 30s, 1m, 5m, 15m, 30m, 1h, 4h, 1d, 1w. Changing one changes the global timeframe other windows read; sub-minute timeframes are marked as such in the selector.","Backtests deliberately fetch raw bars instead of using HA/Renko/range display bars, because those rewrite OHLC and even timestamps.","Auto-refresh (◷ Auto) re-fetches the newest bars every 30 seconds, pauses while the tab is hidden or the market is closed, and preserves your zoom and pan."],note:{kind:"warn",title:"Transformed bars are a display choice",text:"If you are validating a model, keep the chart on a raw type and let Backtest Studio use the untransformed series. A Heikin-Ashi candle is not a price you could have traded."}}),g("Data provenance and market state",{kicker:"Trust",bullets:["The status bar names the provider that actually served the bars. Synthetic data is always labelled synthetic; there is no silent substitution.","The market dot (● open, ○ closed) follows the instrument’s session: US equities, CME futures, forex, crypto, European and Asian hours are modelled separately.","News refreshes on its own cadence and never changes prices. An event banner is context, not a signal.","Auto-refresh does not simulate missing bars. A paused or failed refresh is visible, so a frozen price cannot masquerade as a live one."],hints:["If you need a known-good series for a demo, use the Synthetic Information Lab rather than pretending a quiet live symbol is complete."]}),g("Drawing like an analyst",{lead:"Drawings are annotations for your future self. Keep them few enough to mean something.",table:{head:["Tool","Key","Best for"],rows:[["Trend line","Numpad 4","Two points that define a slope; breaks are decisions."],["Ray","Numpad 6","A trend that should keep projecting right."],["Horizontal","Numpad 5","Support, resistance, prior high/low, round numbers."],["Rectangle","Numpad 7","A price and time zone: consolidation, gap, supply."],["Fib retracement","Numpad 8","Retracement levels between two swings."],["Channel","Numpad 9","A trend plus a parallel boundary."],["Text","Numpad +","The one sentence that explains the setup."]]},hints:["Use the text tool to write the invalidation level, not the target. The target feels good; the invalidation is what you need at 3 a.m."]})],cta:{label:"Open the Control Deck",windowId:"deck"},related:["trading","vp","backtest","settings"]},{id:"trading",title:"The Trading Panel",short:"Trading panel",glyph:"⇅",accent:"#00ccff",group:"Trading",tagline:"manual intent or model execution — never an accident",summary:"The Trading panel is the execution boundary. Manual mode sends a single paper order; model mode lets a saved signal engine trade its own decisions. Both use the paper broker and the same cost model as your research.",why:"This is where a hypothesis becomes a position. The panel is intentionally boring: one ticket, one quantity, visible positions and a clear mode badge. Boring execution is what makes the research numbers comparable to the forward results.",quick:["Paper broker by default","Market / limit / stop / stop-limit","Units adapt to the instrument","Model mode is opt-in"],scene:{kind:"trading",focus:"ticket",caption:"The manual ticket: spread, buy/sell prices, quantity, order type, working orders and positions."},sections:[g("Two modes, one panel",{kicker:"Anatomy",lead:"The small MANUAL / MODEL pill in the header swaps the whole execution surface. The mode badge is always visible, so you can never mistake a model order for your own click.",callouts:[{n:1,title:"Mode pill",text:"Manual = your clicks. Model = the active signal engine decides, and the panel shows its status and the last decision."},{n:2,title:"Ticket",text:"SELL on the left, BUY on the right, each showing the paper broker’s executable price. The spread sits above them."},{n:3,title:"Quantity",text:"Shares, contracts, lots or coins depending on the instrument. The unit is shown next to the field and is not inferred silently."},{n:4,title:"Order type & working orders",text:"Market, limit, stop and stop-limit. Working orders can be cancelled individually; positions can be closed from their row."},{n:5,title:"Account line",text:"Cash, equity and realised / unrealised P&L for the paper account. This is the same account Performance & Review reads."}]}),g("Place a paper order",{steps:[{title:"Load the instrument",text:"Pick the symbol and timeframe on the chart. The panel prices follow the chart and the paper broker, not a separate feed."},{title:"Choose the size in the right unit",text:"Set quantity and confirm the unit label. A futures contract is not a share; the panel will not guess for you."},{title:"Choose the order type",text:"Market for immediate intent, limit for a price, stop for a trigger, stop-limit for both. The extra price fields appear only when the type needs them."},{title:"Send and read the fill",text:"The fill note records price, commission and slippage. Every fill is a real event in the ledger and in Performance & Review."},{title:"Manage it",text:"Cancel working orders, close positions from their row, or use the paper hotkeys (Alt+Shift+B / S / X) when the chart has focus."}],note:{kind:"info",title:"Nothing here sends a real order",text:"Trading Accounts in Settings stores broker credentials for a future integration, but the panel in this build routes every order to the in-app paper broker. The fill accounting is designed to reconcile with broker cash — no double-counted slippage."}}),g("Order types and units",{table:{head:["Order","It means","Use it when"],rows:[["Market","Fill now at the best available paper price","You want to be in or out, and the spread is acceptable."],["Limit","Fill at your price or better","You are willing to wait for a level."],["Stop","Trigger a market order when price crosses","You need a defensive exit or a breakout entry."],["Stop-limit","Trigger a limit order when price crosses","You want a trigger and a price ceiling at once."]]},bullets:["Units: shares for stocks and ETFs, contracts for futures, lots for forex, coins for crypto. The panel prints the unit next to the quantity.","Commission and slippage come from the paper settings in Settings → Trading Accounts → Paper Trading. Research windows replay with the same values.","The ledger records every fill with its commission and slippage separately, so a report can show execution cost without conflating it with market movement."]}),g("Model mode: letting a signal execute",{lead:"Model mode connects the active signal engine to the paper broker. It is a deliberate promotion: the engine must be selected and its primary settings loaded first.",steps:[{title:"Select the engine",text:"Choose the signal model in the Trading panel or the engine picker. Its saved primary settings and execution layer load with it."},{title:"Read the status line",text:"Model mode prints what the engine is doing, which bar it last evaluated and why it did or did not act. A silent model is not a bug; it may simply be waiting for a crossover."},{title:"Set the risk boundary",text:"Size, stop and target modes come from the execution layer. Change them there, not by editing the script mid-session."},{title:"Watch the first fills",text:"Stay in Performance & Review while the first orders print. Compare the fill price and the decision bar; that gap is the execution model, not a mystery."}],note:{kind:"warn",title:"Model mode is not a licence to skip the gates",text:"A model that has never seen a backtest, an optimizer sweep and a holdout is still an untested idea. Model mode makes execution automatic; it does not make the idea good."}}),g("Risk rules that keep the panel honest",{kicker:"Practice",hints:["Size from the stop, not from conviction: decide the invalidation first, then let the position size follow.","If the spread is wide enough to notice, the edge is probably smaller than the spread. Wait for liquidity.","Use the paper account long enough to see a losing sequence. A model that has only been tested on a winning streak has not been tested.","Keep one execution rule set per model. If you change sizing, you have changed the strategy — re-run the replay."]})],cta:{label:"Show me the Trading panel",windowId:"trading"},related:["performance","backtest","chart","hotkeys"]},{id:"deck",title:"The Control Deck",short:"Control Deck",glyph:"▤",accent:"#7ce8ff",group:"Trading",tagline:"the one menu that opens the whole terminal",summary:"The Control Deck is the master menu behind the ▤ button: view controls, volume profile, every analysis window, data refresh, render quality, appearance and a registry of every open window.",why:"The deck is the difference between a terminal you use and a terminal you explore once. It is also the recovery path: any closed window can be reopened from its WINDOWS list without reloading the app.",quick:["Opens from toolbar ▤","Seven control groups","Every window registered","Stays above floating windows"],scene:{kind:"deck",focus:"signals",caption:"The deck, grouped by job. The WINDOWS section at the bottom is a live registry, not a static menu."},sections:[g("How the deck is organised",{kicker:"Anatomy",lead:"Groups are ordered from “how the chart looks” to “what is running”. The order is stable, so muscle memory works.",callouts:[{n:1,title:"VIEW",text:"Toggle 2D/3D, choose pane dominance when a 3D lower deck is present, frame the lower pane, and reset the chart view."},{n:2,title:"SIGNALS & MODELS",text:"The editor and every research window: Backtest, Optimize, ML Labs, Regime Lab, Synthetic, Performance and Alerts. Opening one closes the deck so the window is not hidden behind it."},{n:3,title:"DATA",text:"Auto-refresh. On, the chart re-fetches the newest bars every 30 seconds, with the source named in the status bar."},{n:4,title:"PERFORMANCE",text:"Render mode: Auto, Ultra, High, Medium, Low. Lower modes reduce shadows, gradients and particles for weaker GPUs."},{n:5,title:"APPEARANCE",text:"The Scene Editor launcher. Pick Upper, Lower or Both; it owns the shared light rig and each pane’s geometry."},{n:6,title:"WINDOWS",text:"A live list of every closable widget with an ON/OFF state. Click a row to hide or show it. This is how a closed window comes back."}]}),g("Group by group",{lead:"A quick reference for what lives where.",table:{head:["Group","Controls","Reach for it when"],rows:[["VIEW","3D, pane focus, frame lower, reset","The chart is zoomed somewhere unhelpful or you want the 3D read."],["VOLUME PROFILE","VP 3D","You need the profile panel: placement, style, overlays, VPI."],["SIGNALS & MODELS","Editor, Backtest, Optimize, ML, Regime, Synthetic, Performance, Alerts","You are moving from an idea to evidence."],["DATA","Auto refresh","You want the newest bars without leaving the chart."],["PERFORMANCE","Render mode","The app feels heavy or the GPU is shared."],["APPEARANCE","Visuals","The 3D scene needs tuning."],["WINDOWS","Every widget","A window was closed, or you want a clean surface."]]},hints:["The deck is a menu, not a window: it is lifted above every raised panel while open, so you can open Settings or the editor without the deck disappearing behind them."]}),g("Recovering a window",{steps:[{title:"Open the deck",text:"Click ▤ Control Deck in the toolbar."},{title:"Find the row",text:"Scroll to WINDOWS. The dot says ON if the window is visible, OFF if it is hidden or minimized."},{title:"Click once",text:"The window is shown or hidden without losing its state, results or scroll position."}],note:{kind:"tip",title:"Minimised is not closed",text:"Minimizing drops a window into the bottom-left dock and keeps all of its state. Closing hides it; the WINDOWS registry is still the way back."}}),g("The two knobs worth understanding",{kicker:"Performance and appearance",bullets:["Render mode is a quality/throughput trade. Auto is right for most machines; Ultra is for a strong discrete GPU; Low is for integrated graphics or a shared desktop.","Appearance opens the Scene Editor, which targets the upper chart, the lower deck or both. Interface glow and signal marker shapes remain in Settings → Display.","Neither control changes the underlying data. A slower render mode never changes a backtest, and a nicer glow never changes a signal."]})],cta:{label:"Open the Control Deck",windowId:"deck"},related:["map","settings","visual","hotkeys"]},{id:"vp",title:"Volume Profile & Bars",short:"Volume Profile & Bars",glyph:"▥",accent:"#b48cff",group:"Trading",tagline:"where value traded, and whether it is moving",summary:"The volume profile is a histogram of volume at price in its own gutter: POC, value area, nodes and delta, with three placements and five styles. It answers “where is value accepted?” rather than “where did price go?”.",why:"Price tells you what happened; volume-at-price tells you where participants agreed. The POC and value area are the levels other traders can see too, which makes them useful for entries, targets and invalidation.",quick:["Side, Per-Bar, Depth","Five styles","POC + value area + nodes","POC migration"],scene:{kind:"vp",focus:"profile",caption:"Price on the left, value on the right. The gold rail is the POC; the shaded bins are the value area."},sections:[g("Reading the profile",{kicker:"Anatomy",lead:"The profile is computed from the bars currently in view, so the POC always belongs to what you are looking at.",callouts:[{n:1,title:"Profile gutter",text:"A horizontal histogram of volume by price. It sits beside the candles and narrows the chart rather than covering it."},{n:2,title:"POC",text:"The price with the most traded volume. It is the market’s loudest agreement level; the dashed migration rail shows where it sat in the first half of the window."},{n:3,title:"Value area",text:"The band containing the chosen percentage of volume (70% by default), with VAH and VAL rails. Value outside the band is rejected or accepted, and that is the decision."},{n:4,title:"HVN / LVN",text:"High-volume nodes are acceptance; low-volume nodes are the gaps price moves through quickly. They are the natural targets and stop zones."},{n:5,title:"Delta",text:"Signed pressure versus total volume. It answers who was more aggressive at that price, not just how much traded."}],hints:["A POC that is flat while price trends is a warning: value is not following price, and the move may be thin."]}),g("Placement and style",{lead:"The same computation, three placements and five drawings. Pick the one that answers your question.",table:{head:["Setting","Options","Effect"],rows:[["Placement","Side · Per-Bar · Depth","One aggregate profile, a profile per candle (VPI voxels), or a value wall extruded into 3D."],["Style","Bars · Split · Heat · Delta · Contour","Histogram, buy/sell split around a spine, thermal density, signed pressure, or the value-ridge silhouette."],["Width","Profile width","How much of the gutter the profile occupies; the chart narrows to match."],["Bins","Price bins","Resolution of the histogram. More bins show structure, fewer show the shape."],["Lookback","0 = visible window","How many bars feed the profile. Zero means exactly what is on screen."],["Value area","Percent","The share of volume considered “accepted” for the VAH/VAL band."]]}}),g("Overlays and the readout",{bullets:["Value area band, VAH/VAL rails, POC rail, delta POC marker, HVN/LVN nodes and the per-bin delta spine can be toggled independently.","The delta readout summarises buy versus sell pressure across the profile; it is a diagnostic, not a standalone entry signal.","POC migration draws a dashed rail from the first half’s POC to the current one. Direction matters more than position.","When a feed reports no volume, the readout is labelled RNG VOL and bar range stands in for volume. That is a different measurement, and it says so.","Per-Bar placement turns on VPI — volume-per-index voxels. It is the most visually rich mode and the heaviest; use it deliberately.","Every visual control here is mirrored in Scene Editor → Volume profile, so the profile look can be changed beside the scene light without opening this panel. Either surface updates the other."],note:{kind:"tip",title:"The gutter is part of the chart",text:"Because the profile occupies the axis gutter, widening it changes the visible bar count and the apparent scale. Compare two profiles at the same width before drawing conclusions."}}),g("Using it in a decision",{kicker:"Practice",steps:[{title:"Mark acceptance",text:"Find the POC and the value area. Is price inside value, rejecting it, or accepting above it?"},{title:"Find the vacuum",text:"Look for LVNs between the current price and the next HVN. That gap is the likely path; the next node is the likely destination."},{title:"Check migration",text:"Turn on POC migration. Is value moving with price, or is price running away from value?"},{title:"Set invalidation",text:"Place the stop beyond the node that would have to fail for the idea to be wrong — not at a round number because it is convenient."}],hints:["The profile is descriptive. It tells you where the market has accepted risk; it does not tell you when the next order will arrive. Pair it with a signal and an execution rule."]})],cta:{label:"Open Volume Profile & Bars settings",windowId:"vp"},related:["chart","trading","backtest"]},{id:"news",title:"News & Events",short:"News & events",glyph:"📰",accent:"#00ccff",group:"Trading",tagline:"context for risk, never a signal",summary:"The News box lists symbol headlines, earnings and macro events with local timestamps. Fed-related keywords raise a yellow banner. Refresh cadence is five minutes while the panel is visible.",why:"Most avoidable losses are not model failures; they are event risk taken unknowingly. The news panel exists to make the calendar visible before you size a trade, not to inspire one.",quick:["Symbol news","Earnings tags","Fed / macro banner","Refresh every 5 minutes"],scene:{kind:"news",focus:"headlines",caption:"Headlines with tags, a macro banner, and the feed’s place beside the chart."},sections:[g("What it shows",{callouts:[{n:1,title:"Symbol stories",text:"Recent headlines for the loaded symbol, with source and local time. They are context, not a sentiment score."},{n:2,title:"Earnings",text:"Recent and upcoming reports. An earnings date is a known unknown: the range widens whether or not the model has an opinion."},{n:3,title:"Macro banner",text:"FOMC, Federal Reserve, interest-rate and economic-data keywords raise a banner when relevant. It is a warning light, not a trade instruction."},{n:4,title:"Refresh and limits",text:"The feed refreshes every five minutes while the panel is visible. A missing story is not proof that nothing happened; it is the limit of this feed."}]}),g("Reading it without over-reading it",{bullets:["Use headlines to decide whether to hold through an event, not to decide direction. The market’s reaction is in the price; the headline is only the trigger.","An earnings tag is a volatility warning. If your stop assumes a normal bar, an event day invalidates that assumption.","The panel refreshes every five minutes while it is visible and the tab is active. A missing item is not proof that nothing happened; it is the limit of this feed.","The advisor can cite news when web search is enabled and the backend is reachable. It will say when it could not reach a source."],note:{kind:"warn",title:"Headlines are not backtests",text:"A story that “obviously” explains a move is a narrative after the fact. If a news rule is part of your edge, it has to be encoded, replayed and validated like any other signal."}})],cta:{label:"Show me the News panel",windowId:"news"},related:["chart","advisor","trading"]},{id:"active-signals",title:"Active Signal Models",short:"Active signals",glyph:"◉",accent:"#2dffb3",group:"Trading",tagline:"the loadout — what is allowed to speak",summary:"The top-left panel lists every model that is currently running. Each row carries four independent controls — inputs, dashboard visibility, paper-execution arming and removal — and the header holds the OakGuard entry point.",why:"A model can be saved, backtested and even drawn on the chart and still not be running. This panel is the only place that decides which scripts are live, which of them may place paper orders, and which may speak on the dashboard. Learning it prevents the two classic mistakes: believing a model is trading when it is only saved, and arming a model you meant to compare.",quick:["One row per running instance","⚙ inputs · 📊 metrics · 🤖 arming · ✕ remove","OakGuard lives in the header"],scene:{kind:"signals",focus:"list",caption:"The loadout, its inputs and the dashboard it feeds: three windows, one chain."},sections:[g("What the panel owns",{kicker:"Anatomy",lead:"The list is a roster, not a library. A script appears only after it has been applied to the chart, and it disappears the moment you remove it — the saved script itself is untouched.",callouts:[{n:1,title:"Count and roster",text:"The header counts the running instances. Each row names one instance and the category it was saved under — the same colour the dashboard uses for it."},{n:2,title:"Four controls",text:"⚙ opens that model’s inputs, 📊 adds or removes its metrics from the dashboard, 🤖 arms its signals for paper execution, ✕ removes it from the chart and the roster."},{n:3,title:"OakGuard",text:"The green pill opens the referee that decides whether an AI-written rule may be promoted into the validator. It reviews scripts; it never places orders."},{n:4,title:"Drag by the header",text:"Grab the title bar to move the panel and the drawing rail follows beneath it. The panel docks under the header band on each load; it is the anchor of the left column."}]}),g("The four controls, precisely",{lead:"Every control is independent. Knowing which one you changed is what keeps an experiment attributable.",table:{head:["Control","It changes","It does not change"],rows:[["⚙ Inputs","The parameters of that one instance, stored per model","The script source, or any other instance of it"],["📊 Dashboard","Whether the model’s plots appear on the Universal Dashboard","Whether it draws on the chart"],["🤖 Auto-execute","Whether its signals may reach the paper broker","The Trading panel’s master arm, which is still required"],["✕ Remove","The roster and the chart rendering for that instance","The saved script in the OakScript library"]]},note:{kind:"warn",title:"Two keys, one door",text:"Paper execution needs the Trading panel in Model mode, its master arm on, and this row’s 🤖 armed. Any one of them off means signals are visible but nothing is sent. That is deliberate: arming is never implied by loading a model."}}),g("How it connects to the other windows",{steps:[{title:"To Model Inputs",text:"⚙ opens the inputs panel scoped to that instance only. Moving a slider re-runs the script on the current bars and stores the value against the model, so two instances of the same script can hold different parameters."},{title:"To the Universal Dashboard",text:"📊 is the same switch as the row at the top of Model Inputs. Turning it off keeps the model drawing on the chart and off the dashboard — the right move when one model’s plots would drown out another’s."},{title:"To the chart",text:"Every running model executes on each bar the chart loads, in the order it was added. Its plots, levels and shapes are drawn by the same renderer whoever wrote the script."},{title:"To the library",text:"Removing a row never deletes the script. Re-apply it from the 📊 Signal Models menu on the action bar, or load it again from the OakScript library."}]})],cta:{label:"Show me the Active Signal Models panel",windowId:"signals"},related:["model-inputs","dashboard","editor","trading"]},{id:"dashboard",title:"Universal Dashboard",short:"Dashboard",glyph:"▦",accent:"#7ce8ff",group:"Trading",tagline:"one read-out for every model that is speaking",summary:"A single panel that reads the latest value of every plot, level, 3D layer and signal shape produced by the running models. Everything on it is derived from chart output: nothing is typed in, and nothing is invented.",why:"Charts are good at shape and bad at exact values. The dashboard is where a model’s current numbers can be read at a glance and compared with another model’s, without covering the price action with labels. Because it is derived rather than authored, a model that produces no plots cannot appear here — an absence is a fact about the script, not a dashboard bug.",quick:["Latest value per plot","Levels deduped","A− / A+ text size","Per-model visibility"],scene:{kind:"signals",focus:"dashboard",caption:"A dashboard section is one running model: its category colour, its current values, and its signal tally."},sections:[g("What each block can show",{lead:"The panel groups a model’s output the same way the renderer does, so a value on the dashboard and the same value on the chart always agree.",table:{head:["Block","Source","What it tells you"],rows:[["Chart","plot() on the main chart","The latest value of each main-pane series"],["Oscillator","plot() with a separate pane","The latest oscillator reading the charts show below"],["Levels","hline() calls","The prices currently drawn as horizontal levels, deduped"],["3D","plot3d() calls","Which surface or ribbon layer the model contributes"],["Regime","bgcolor() / fill()","The background regime the model last painted"],["Signals","plotshape() calls","The long and short shape counts across the loaded bars"]]},hints:["One plot call runs once per bar, so the panel keeps the last value per name rather than one row per bar. That is why a 500-bar chart still shows one CCI number, not five hundred."]}),g("Why a number can disappear",{kicker:"Troubleshooting",bullets:["The model is hidden here: 📊 in Active Signal Models (or the row at the top of Model Inputs) is off. It still draws on the chart.","The script produced no plots — a script that only paints backgrounds has a regime row and nothing else.","The script has errors. The dashboard prints the first errors at the bottom of that model’s block instead of silently showing stale values.","No model is running at all. The panel says so and points back at the Signal Models menu; it never shows a placeholder metric."],note:{kind:"info",title:"A read-out, not a scoreboard",text:"The dashboard shows what a model currently says, not whether it is right. A confident-looking number with no replay and no forward record is still just a number."}}),g("Reading it comfortably",{steps:[{title:"Size the text",text:"A− and A+ change the metric text size for this session. Rows are laid out from that size, so the panel re-renders rather than scaling the container."},{title:"Place it once",text:"Drag the header, or resize from the bottom edge. The position is remembered; a position that would sit over the bottom toolbar is discarded on the next load so the menu is never trapped."},{title:"Collapse it",text:"The − button sends the panel to the window dock. Its content survives and its tab keeps the dashboard accent, so it is findable among the other minimized windows."}]})],cta:{label:"Show me the Dashboard",windowId:"dashboard"},related:["active-signals","model-inputs","editor"]},{id:"drawing-rail",title:"Drawing Tools",short:"Drawing tools",glyph:"╱",accent:"#ffd166",group:"Trading",tagline:"annotations on the bars — never orders",summary:"The vertical rail beside the chart holds the cursor, seven drawing tools, an eraser, a clear-all action, a minimize control and its own field-guide tile. Every tool is mirrored on the numpad, and the sheet lives for the session: changing symbol clears it.",why:"A drawing is how a discretionary read becomes visible: a level, a channel, the place a thesis breaks. Keeping drawings on the chart and orders in the Trading panel means a rough sketch can never be mistaken for an instruction to the broker.",quick:["Cursor + 7 tools + eraser","Numpad mirror","Session-only sheet","Clear-all asks nothing — use undo"],scene:{kind:"terminal",focus:"rail",caption:"The rail sits left of the chart; the terminal scene shows where its drawers land."},sections:[g("The rail, top to bottom",{callouts:[{n:1,title:"Cursor",text:"The neutral tool. Click a drawing to select it, Delete removes the selection, Escape deselects. Panning and zooming the chart work in this mode."},{n:2,title:"Seven tools",text:"Trend line, ray, horizontal, rectangle, Fib, channel and text. Each anchors to bar time and price, so a drawing stays on the bars it was made on when you pan or zoom."},{n:3,title:"Eraser and clear",text:"The eraser deletes the drawing you click. Clear removes every drawing on the chart immediately — it is the one action on this rail with no confirmation, which is why the cursor/Delete path exists."},{n:4,title:"Minimize and the guide tile",text:"− collapses the rail into the window dock. The gold coin at the top opens this field guide without leaving the chart. Both keep the rail’s amber accent in the dock."}]}),g("Drawing accurately",{steps:[{title:"Pick the tool, then place two points",text:"Most tools take a start and an end anchored to the bar under the pointer — not to a pixel — so a drawing keeps its meaning when the chart is zoomed."},{title:"Mirror it on the numpad",text:"Numpad 4/6/5/7/8/9/+ select the same tools, Numpad − undoes, Numpad * clears, Numpad / is the eraser. NumLock must be on, and the shortcuts can be disabled in Settings without disabling the rail."},{title:"Keep one symbol per sheet",text:"Drawings live for this session, not per instrument. Changing the symbol clears the sheet, and coming back to it starts empty — finish the level or note the prices before you switch."},{title:"Undo before you clear",text:"Delete removes the selected drawing. Clear is instantaneous and applies to the whole symbol, so use it deliberately."}],note:{kind:"warn",title:"Drawings are not orders",text:"A level drawn on the chart does not create a limit order, a stop or an alert. If a price matters to execution, put it in the Trading panel or encode it in the script — the chart will never send anything on your behalf."}})],cta:{label:"Show me the drawing rail",windowId:"draw"},related:["chart","hotkeys","active-signals"]},{id:"action-bar",title:"The Action Bar",short:"Action bar",glyph:"▬",accent:"#ffd43b",group:"Trading",tagline:"DAFE ⓘ — the four searches, the menu, and the way back",summary:"The floating bar along the bottom carries the brand and its field-guide coin, the symbol search, bar type, timeframe, the signal-model picker, the Control Deck and Settings. It collapses into a compact DAFE tab that keeps the brand and this guide one click away.",why:"Almost every “where is that?” question ends here. Knowing which control is a search (symbol, bar type, timeframe, model) and which is a menu (Control Deck, Settings) is the difference between hunting through panels and opening the right window first time.",quick:["DAFE ⓘ + collapse handle","Four searches on the bar","Control Deck opens everything","Brand stays in the collapsed tab"],scene:{kind:"terminal",focus:"deck",caption:"The bar under the chart: brand and guide coin, the searches, the deck and settings."},sections:[g("What each control is",{kicker:"Anatomy",lead:"Read left to right: identity, data, rendering, then the menus that open everything else.",callouts:[{n:1,title:"DAFE ⓘ |",text:"The brand, a gold field-guide coin, and a rule. The coin opens this guide; the whole unit and the collapse handle stay visible when the bar collapses, so help is never more than one click away."},{n:2,title:"Symbol search",text:"Type to filter the full instrument universe. The chosen symbol drives the chart, every analysis window and the Trading panel; its status line names the feed that answered."},{n:3,title:"Bar type and timeframe",text:"Bar type changes the rendering (candles, Heikin-Ashi, Renko, range, volume, tick, Kagi, footprint, line, area, dollar, imbalance). Timeframe changes the bars themselves and is shared with the research windows."},{n:4,title:"Signal Models picker",text:"Adds a script from the library to the chart and to Active Signal Models. It selects a model; it never writes one."},{n:5,title:"Control Deck and Settings",text:"▤ opens the master menu (view, volume profile, every analysis window, data, performance, windows). ⚙ opens terminal-wide configuration. Both sit above every panel."},{n:6,title:"Collapse",text:"The chevron turns the bar into a compact floating tab containing the brand, its guide coin and the handle. Nothing else is lost — expanding restores the same controls."}]}),g("The demo universe",{lead:"In the hosted build the bar tells the truth about what it can serve: the search shows every instrument, but only the demo’s curated set can be loaded.",bullets:["Every instrument the terminal knows stays visible in the search, so the full surface is discoverable. Instruments outside the demo universe are greyed and marked locked; clicking one does nothing.","Only SPY, QQQ and DIA load. A typed ticker outside that set resolves to SPY rather than failing, and the input shows the symbol that actually loaded.","The demo data is synthesized, seeded per symbol and timeframe, and labelled “synthetic live” in the status line. It is not history and no window claims it is.","The forming bar updates every second and rolls at the selected timeframe’s cadence, so switching timeframe changes both the series and the speed of the tape."],note:{kind:"info",title:"Why the list is longer than the universe",text:"A search that hides most of its catalogue teaches the wrong lesson about the terminal. Showing the full list and locking the unavailable rows is deliberate: you can see what exists, and you can see exactly what this demo can provide."}}),g("Collapsing and getting back",{steps:[{title:"Collapse when the chart matters",text:"The chevron shrinks the bar to the brand tab at the bottom centre. The chart reclaims the space; the guide coin stays reachable."},{title:"Expand",text:"Click the chevron again. Every control returns in its previous state — symbol, timeframe and bar type are untouched by the collapse."},{title:"Drag it",text:"The bar can be dragged by empty space and resized from its right handle. Menus flip above or below it depending on where it sits, so they stay on screen."},{title:"If a menu looks missing",text:"A menu opened from the bar is in the top layer by design. If nothing appears, the bar may be behind a fullscreen window — exit fullscreen or press Escape."}]})],cta:{label:"Open the Control Deck",windowId:"deck"},related:["deck","chart","active-signals","settings"]}],Jt=[{id:"editor",title:"The OakScript Editor",short:"OakScript editor",glyph:"⌘",accent:"#b48cff",group:"Build",tagline:"write the signal, inspect the evidence, ship the model",summary:"OakScript is the terminal’s own language for signals. The editor runs a script against the chart, exposes its numeric inputs, plots it in 2D or 3D, checks it for silent defects, and saves it into the model library.",why:"A signal you cannot read is a signal you cannot improve. OakScript keeps the idea in text, the parameters in inputs and the evidence in diagnostics, so every model stays auditable — including the ones the AI writes for you.",quick:["Inputs become UI controls","2D and 3D plots","Built-in diagnostics","Agent can write and fix"],scene:{kind:"editor",focus:"code",caption:"The editor: script, chart preview, live inputs, diagnostics and the agent strip."},sections:[g("The editor at a glance",{kicker:"Anatomy",lead:"The editor is a small workshop, not a text box. Each pane answers a different question about the same script.",callouts:[{n:1,title:"Script",text:"Your model in OakScript. The line-number gutter and syntax colouring are there to make the structure legible, not to hide it."},{n:2,title:"Run / save bar",text:"Run applies the script to the chart; Save stores it in the library; Diagnostics opens the editor report; the agent buttons write or repair code."},{n:3,title:"Chart preview",text:"The script’s plots on the current bars. This is the same chart the signal will run on, not a mock."},{n:4,title:"Inputs",text:"Every input() becomes a live control. Change it here to retune the model without editing the script; save it to make the change permanent."},{n:5,title:"Diagnostics",text:"Static checks for type errors, look-ahead, dead signals, NaN paths and input sanity. Warnings explain what they found."},{n:6,title:"Agent strip",text:"Ask the editor model to explain, extend or repair the script. Auto-accept decides whether proposed code lands automatically."}]}),g("A first script",{kicker:"Language",lead:"OakScript is expression-oriented: compute series, then plot or alert. This is a complete, honest model with one exposed parameter.",code:{caption:"An EMA-cross model with an explicit input and an alert. It plots the fast line and declares a condition — nothing is hidden in a black box.",text:`len = input(20, "Length", 2, 200)
fast = ema(close, len)
slow = ema(close, len * 2)
bull = crossover(fast, slow)
bear = crossunder(fast, slow)

plot(fast, "Fast", "#2dffb3")
plot(slow, "Slow", "#b48cff")
alertcondition(bull, "Bull cross")
alertcondition(bear, "Bear cross")`},bullets:["input(default, title, min, max, step) exposes a parameter to the UI; the default decides whether it is a number, boolean or string. The default and the min/max are part of the model.","plot() draws on the main chart; separate plots go to the lower pane. plot3d() draws in the 3D deck with a style such as surface, ribbon, bars3d or scatter.","alertcondition() records a firing with the variable values at that bar. alert() sends a message; both appear in Signal Alerts.",'ml.predict("id") and rl.action("id") consume models trained in ML Labs. plotimage(bar_index, price, "name") places a saved image asset.',"The script is stored locally and synced with the phone when this PC’s backend has a library copy. A model is never silently replaced."]}),g("Inputs, overrides and primary settings",{lead:"There are three ways to change a model. They are not interchangeable, and knowing which one you used matters when you compare results.",table:{head:["Control","Scope","When to use"],rows:[["Input panel","Current editor session","Exploring a value before committing it."],["Save as primary settings","The saved model, every window","The value you want future backtests and live runs to preload."],["Execution layer","How the signal trades","Costs, sizing, stop/target mode — separate from the signal itself."]]},bullets:["The primary-settings badge tells you whether the current form is the saved baseline or a variant. Saving is an explicit button, not automatic.","Registering a model in the library makes it selectable in the model picker used by Backtest and Optimizer. Regime and ML keep their own model registries, not the script library.","Overrides travel with a backtest run; the manifest records them, so a later reader can tell which values produced the result."]}),g("Diagnostics: the checks that catch quiet bugs",{kicker:"Quality",bullets:["Look-ahead: a series that uses a future bar makes a backtest look better than reality. The check flags the pattern before the run.","Dead signal: a condition that can never be true — a breakout compared with a window that includes the current bar, for example.","NaN paths: a computation that becomes undefined and stays undefined. The chart may look fine while the signal is empty.","Type and input sanity: a length of zero, a negative period, a missing plot name. These are cheap to fix here and expensive to discover later.","The editor’s diagnostics are the first layer. OakGuard is the second: it learns rule classes from runtime evidence and enforces them for every script."],note:{kind:"info",title:"Warnings are not failures",text:"A warning that explains a legitimate choice is fine. Read it, decide, and move on. A warning you do not understand is a reason to stop, not a reason to click past it."}}),g("Saving, the library and the agent",{steps:[{title:"Name it as a model, not a draft",text:"Use the instrument or behaviour in the name: “EMA cross · 1h · trend filter”. Future-you will thank you."},{title:"Save, then set primary settings",text:"Saving writes the script. Saving primary settings writes the tuned inputs and execution layer the model should run with."},{title:"Use the agent for the boring parts",text:"Ask it to add an input, explain a diagnostic, or rewrite a condition. With auto-accept off, every proposed change waits for you."},{title:"Send it to research, not straight to live",text:"Backtest the saved model, sweep its inputs, then paper-trade it. The editor is where a model is born, not where it earns trust."}],hints:["If the agent writes something you cannot explain line by line, do not save it. Ask for an explanation first; a model you cannot read is a model you cannot maintain.","The Look button sends the rendered chart to the vision model and reports what it can and cannot see. Use it to catch “the code is right but the picture is empty” failures."]})],cta:{label:"Show me the editor",windowId:"editor"},related:["oakguard","backtest","alerts","saving"]},{id:"library",title:"Library & Language Reference",short:"Library & docs",glyph:"❖",accent:"#00ccff",group:"Build",tagline:"every built-in model, and the reference that stays current",summary:"The editor ships a generated documentation panel and a library of 41 built-in indicators: three automated signal engines, moving averages, oscillators, volatility and volume studies, 3D visualisations, adaptive and machine-learning models, and user-created examples.",why:"The exact signature of a builtin is a contract, not a suggestion. The library reference tells you what already exists so you do not reinvent a study; the generated Docs panel tells you the arguments the interpreter actually accepts, which is more trustworthy than a copied snippet.",quick:["41 built-in indicators","Generated reference","Docs is source of truth","Cartridges for portability"],scene:{kind:"editor",focus:"code",caption:"Every library model is a complete script; the Docs panel is generated from the same builtin registry the interpreter uses."},sections:[g("The live reference",{kicker:"Docs",lead:"Open the editor and choose Docs. The panel is generated from the builtin registry, so it lists the functions, arguments and examples that this build actually executes — including the parts that changed since a tutorial was written.",bullets:["Start with “Input Parameters” for input(), then “2D Plotting” and “3D Plotting” for the drawing calls. The language chapters cover control flow, arrays, OakRing and matrices.","The standard-library chapters (moving averages, oscillators, volume/volatility, signal detection) name the functions and their expected arguments.","“Execution Model (Bar-by-Bar)” explains how a script sees history and the live bar; this is the chapter to read before debugging a repainting signal.","The alerts, consensus and OakGuard chapters document the event and validation paths. The examples at the end are complete scripts, not fragments.","The panel is always more current than the guide. If a signature here disagrees with Docs, Docs wins and the guide is wrong."],note:{kind:"tip",title:"Read the signature before the example",text:"A familiar function name is not a promise about its arguments. atr() takes high, low, close and length in this language; input() is one function whose type comes from its default, not input.int/input.float methods."}}),g("The built-in library",{lead:"Every row is a ready model, not a preset you have to reconstruct. Load one from the editor library, read its source, and use it as a worked example.",table:{head:["Category","Built-ins"],rows:[["Automated signal models","Quantum Reversion Engine · Aurora Momentum Rider · Riptide Scalper"],["Moving averages","Simple Moving Average Crossover · EMA Ribbon"],["Oscillators","RSI · MACD · CCI · Stochastic · Session High/Low Divergence"],["Volatility","Bollinger Bands · ATR Trailing Stops"],["Volume","VWAP Bands"],["Adaptive / ML","Adaptive Genesis Engine (AGE) · Lorentzian Classification"],["3D visualisations","RSI 3D Surface · Volume 3D Bars · MACD 3D Ribbon · RSI Scatter · Fibonacci Levels 3D · EMA Spread Line3D · ATR Wireframe Terrain · Momentum Mesh · Stochastic Helix · ADX Vortex Funnel · CCI Manifold Sheet · Money Flow Nebula · Pivot Constellation · Volume Torus Tunnel · OBV Trail Stream · Temporal Price Ridgeline · ChronoSphere · Echo Chamber · Orbital Confluence · Liquidity Landscape · Wind Velocity Vector 3D"],["Showcase","Structure Cartographer · Nova Signal Engine · Regression Nebula · Liquidity Matrix · Session Chronograph"],["User-created","Adaptive Kernel with OakRing is the shipped example; your own saved scripts appear here too"]]},hints:["The 3D studies are analytical views, not different data. Loading one never changes the bars a 2D model sees.","If you only need an indicator value inside your own script, call its builtin (ema, rsi, atr) instead of loading a whole model that plots it."]}),g("Signatures worth memorising",{kicker:"Language",lead:"These are the calls most custom models use. The types follow the arguments; there are no dotted input.int-style constructors.",table:{head:["Call","Arguments","Returns / effect"],rows:[["input","default, title, min, max, step","A UI control whose type follows the default (number, boolean or string)."],["plot","series, title, colour","Draws a 2D line in the chart pane."],["plot3d","series, name, style, colour","Draws a 3D surface/ribbon/bars/scatter in the 3D deck."],["hline","price, colour","A fixed horizontal reference line."],["alertcondition","condition, title, message","Records a named firing when the condition is true."],["alert","message","Fires a one-shot alert message; execution stays separate."],["atr","high, low, close, length","Average True Range series."],["rsi","source, length","Relative Strength Index series."],["security","timeframe, source","The last confirmed value from a coarser timeframe; never the forming bucket."],["ml.predict","model id","A probability or predicted return from an ML model."],["rl.action","policy id","An action from a reinforcement-learning policy."],["plotimage","bar_index, price, source, width, height","Places a saved image asset at a bar and price."]]},note:{kind:"warn",title:"A wrong signature is silent",text:"OakScript reports many errors at parse time, but a misspelled builtin can still evaluate to a neutral value. The editor diagnostics and OakGuard exist because “it ran” is not the same as “it computed what I meant”."}}),g("Saving, cartridges and images",{bullets:["Save stores the script as a user indicator in the local library. Give it a name that describes the instrument and behaviour; it is how the model appears in the picker.","A cartridge packages an indicator with its metadata so it can move between machines. Import parses and validates it before it becomes a library entry; a malformed cartridge is rejected, not half-installed.",'Image assets are saved by name and referenced from a script with plotimage(bar_index, price, "name"). They live with the library, not inside the script text.',"The built-in library is read-only. If you want to learn from a built-in, duplicate it, rename it, then change one thing at a time so the effect is attributable."],steps:[{title:"Read the source",text:"Load a built-in and read its inputs, conditions and plots. The library is also a set of worked examples."},{title:"Fork with a new name",text:"Save a copy before editing. Never overwrite the only version of a model you have not exported."},{title:"Check the Docs panel",text:"Confirm every call you added against the generated reference; a familiar name with the wrong arguments is the most common silent failure."},{title:"Test, then save primary settings",text:"Run it on the chart, read diagnostics, backtest it, then save the inputs and execution layer the model should run with."}]})],cta:{label:"Open the editor & Docs",windowId:"editor",panel:"docs"},related:["oakguard","backtest","saving","alerts"]},{id:"visual",title:"The Scene Editor",short:"Scene editor",glyph:"◎",accent:"#7ce8ff",group:"Build",tagline:"one place for the upper chart and the lower deck",summary:"The Scene Editor is a live control surface for both chart panes. Every shared control is a two-lane fader: cyan is the upper chart, mint is the lower deck, and both positions are visible at once. Grab a lane to edit that pane, or link Both to move them together. Exposure, glow, background and bar brightness apply in 2D, the isometric 3D wall and the WebGL scene; bloom and geometry preview in a real 3D scene. Global sections below the panes cover the volume profile, signals, the regime layer and interface chrome.",why:"The two panes are one analytical instrument, but they are read differently: the upper chart needs crisp bars, the lower deck needs legible layers. One editor with an explicit target keeps the shared light rig consistent while letting either pane be tuned on its own.",quick:["Two-lane faders","Upper · Lower · Both","Live in 2D + ISO + 3D","Signals · regime · UI glow"],scene:{kind:"visual",focus:"scene",caption:"The editor beside the live scene. Sliders change the renderer, not the model or the data."},sections:[g("The target decides who changes",{kicker:"Scope",callouts:[{n:1,title:"TWO LANES, ONE CONTROL",text:"Each shared row carries both charts at once. Drag the cyan lane to write the upper chart, the mint lane to write the lower deck, or press Both to link the pair. Grabbing the non-active lane switches the target in the same gesture."},{n:2,title:"Shared light",text:"Background theme, background brightness, exposure, bloom strength/threshold and glow. Exposure, glow and background are bridged into 2D and the isometric wall, so those views still answer the fader; bloom is a WebGL post-process."},{n:3,title:"Upper chart section",text:"Bar brightness works in 2D, ISO and 3D. 3D marker scale and gap, fog density and Z spacing are tagged 3D and preview when the main chart has a WebGL scene; the camera reset sits here too."},{n:4,title:"Lower deck section",text:"Deck layer spacing and the deck camera. These are 3D-deck controls and never touch the upper chart, even when the target is Both. Global signal marker size lives in the Signals section below the panes."},{n:5,title:"Presets",text:"Crucible, Professional and Minimal apply the whole look — light and geometry — to the selected target; the pane sections then let you retune one chart."},{n:6,title:"Global sections",text:"Volume profile, Signals, Regime layer and Interface sit below the pane sections. They are not per-pane, so the U/L/Both target does not change them: the profile look mirrors its panel, marker geometry applies to every model, regime brightness applies to every regime paint path, and Interface covers glow, guide coins and the clock format."}],note:{kind:"info",title:"2D is not a dead surface",text:"Rows tagged 3D genuinely need a WebGL scene. Everything without that tag is bridged: the backdrop is repainted at the new brightness, exposure filters the pane, glow scales the ambient halos, and bar brightness tints the bars in 2D, the isometric wall and the WebGL scene. The live 2D / ISO / 3D chip under UPPER and LOWER tells you which renderer each pane is using."}}),g("Independent backgrounds, one control",{lead:"Settings → Display still changes the upper chart’s background. The Scene Editor can also change the lower deck — or both at once — without leaving the chart.",bullets:["Target Upper: the Background menu moves the main chart only. Target Lower: it moves the deck only. Target Both: one selection paints both panes.","Background brightness is a shared control, so it follows the same target. A deck that is too bright under a dim chart is a two-second fix, not a trip to Settings.","Stars and Particles keep the WebGL surface transparent so the theme shows through; Graph and Plain use the solid scene colour.","The Settings dropdown and this window read the same store. A change in either is reflected in the other immediately."],table:{head:["You want to see","Start from","Adjust"],rows:[["Regime structure","Crucible","Lower bloom, raise exposure slightly, reduce fog."],["Signal clusters","Professional","Increase 3D marker scale, raise fog a little for depth, keep Z spacing moderate."],["Dense history","Minimal","Raise Z spacing, lower emissive, reduce background brightness."],["A calm deck under a busy chart","Professional","Target Lower, then reduce background brightness and bloom."]]}}),g("Making the panes agree again",{steps:[{title:"Pick Both",text:"The shared rows load the upper pane’s values. A value marked with * means the two panes currently differ."},{title:"Move one control",text:"That slider now writes the same value to both panes, and the * disappears for that row."},{title:"Check the dedicated sections",text:"Geometry and camera are never shared. Set the upper chart and the deck independently; the target does not disable those controls."},{title:"Presets are a starting point",text:"Apply a preset to Both — it writes the full look to each pane — then tune one pane. Switching to Upper or Lower does not copy the other pane’s values over."}],bullets:["Bloom raises apparent brightness but blurs small features. If two clusters merge, lower bloom before changing the data.","All changes apply live and persist on this device. There is no Save button; the window is a set of renderer values.","Closing the window resets its frame and its text size, like every other window; the scene values themselves are kept."]}),g("Global layers below the panes",{lead:"Not every visual belongs to one chart. Three sections at the bottom of the editor are deliberately global, and the target row does not change them.",bullets:["Volume profile: the main chart’s bar view, placement, visual engine, style, width, bins, lookback, value area, color theme and overlays. These mirror the Volume Profile & Bars panel; either surface updates the other.","Signals: marker size, brightness, offset and style for buy/sell markers on every model on the upper chart, plus the colorblind-safe signal palette. These write the same stores as Settings → Display, so either surface updates the other.","Regime layer: Master sensitivity decides the regime; Regime brightness scales only how strongly it is painted — the 2D bands, the ISO glow and the 3D fog. The Show switch is the same layer toggle as the regime ribbon’s dot/label.","Interface: glow for the toolbar/advisor/window chrome, guide-coin visibility and the 12/24-hour clock. These are UI and formatting preferences, not chart data; bar brightness and marker brightness are the chart controls.","Nothing here changes a model, a signal or a recorded regime read. Brightness is a display multiplier, and the classification is untouched."],note:{kind:"tip",title:"Brightness is not sensitivity",text:"At 0% the regime layer disappears but the detector still runs and the ribbon still reads the regime. Master sensitivity is the dial that changes what the detector decides; brightness only changes how visible that decision is."}})],cta:{label:"Show me the Scene Editor",windowId:"visual"},related:["chart","settings","deck"]},{id:"model-inputs",title:"Model Inputs",short:"Model inputs",glyph:"⚙",accent:"#b48cff",group:"Build",tagline:"only the numbers the author exposed",summary:"A compact window that renders one model instance’s input() definitions as live controls. A slider or number field re-runs that model on the current bars, and the dashboard row above the parameters decides whether its metrics are shown.",why:"Parameters are where an indicator becomes an experiment. The panel exists so a length or threshold can be swept without editing a line of OakScript — while every change stays attributable to one instance, not to the whole library.",quick:["Per-instance parameters","Runs on change","Dashboard row lives here too","Webhook alerts at the bottom"],scene:{kind:"signals",focus:"inputs",caption:"The parameter stack between the roster that opened it and the dashboard it feeds."},sections:[g("Reading the window",{kicker:"Anatomy",lead:"Every row here was declared by the script with input(). The panel cannot invent a parameter, which is why a model with no inputs shows a short explanation instead of an empty form.",callouts:[{n:1,title:"Header",text:"The ⚙ Model Inputs title is the drag handle. Gold coin: this guide. − minimizes to the dock, ✕ closes and returns the window to its default frame."},{n:2,title:"Dashboard row",text:"The first row is not a script input. It is the application-level switch that adds or removes this instance’s metrics from the Universal Dashboard — the same switch as 📊 in Active Signal Models."},{n:3,title:"Parameter rows",text:"Numbers get a slider and a typed value box that stay in step; booleans get a checkbox; text inputs get a field. Every one shows the script’s own title, range and default."},{n:4,title:"Alerts footer",text:"A webhook URL and a Test button. The URL is stored locally and used by the model’s alert() calls; Test sends a labelled test payload so you can verify the receiver before trusting a live signal."}]}),g("What a change actually does",{steps:[{title:"It re-runs that one model",text:"Releasing the slider or committing the number box re-executes the script over the bars already on the chart. Other running models are untouched."},{title:"It is saved against the instance",text:"Overrides are keyed by model scope, so two instances of the same script can hold different lengths at the same time. Reloading the page restores them."},{title:"It can change the metrics, not the layout",text:"New values appear on the chart and on the dashboard immediately. The dashboard keeps one row per plot name, so a parameter change updates a value rather than adding a row."},{title:"It cannot fix a script",text:"If the script throws, the panel still shows the controls but the chart logs the errors in the Active Signal Models list and the dashboard. A parameter is not a debugger."}]}),g("Scope, reset and the missing row",{bullets:["One instance, one scope. Opening ⚙ from a different row rebuilds the controls for that model; values from the previous model are never carried across.","Marker Size is deliberately absent. Signal marker size is a global display setting (Settings → Display → Signal Markers) that applies to every model at once, so it is not repeated here.","Closing the window keeps the overrides. They live with the model instance, not with the panel’s visibility.","A script with no input() calls shows an explanation and a pointer to the editor rather than pretending to have settings."],note:{kind:"tip",title:"Sweep one number at a time",text:"Change one parameter, watch the chart and the dashboard, then change the next. Two sliders moved together make the result unattributable — the same rule the Optimizer enforces when it searches the space systematically."}})],cta:{label:"Show me Model Inputs",windowId:"model-inputs"},related:["active-signals","dashboard","editor"]},{id:"oakscript-docs",title:"OakScript Documentation",short:"Docs & builtins",glyph:"📖",accent:"#7ce8ff",group:"Build",tagline:"one reference, generated from the interpreter itself",summary:"The complete OakScript reference lives here: every builtin, its arguments, the plotting functions and the execution model. It is generated from the same builtin registry the interpreter runs, so a function that exists in the language always has a row here, and a row here always exists in the language.",why:"A copied snippet drifts. A generated reference cannot: the names, argument order and defaults are read from the interpreter, which is why the docs are the authority rather than an example that happened to work. When the agent suggests code you do not recognise, check the signature here before running it.",quick:["Generated, not hand-copied","Searchable in place","Copy any section","The agent reads the same list"],scene:{kind:"editor",focus:"code",caption:"The reference documents the same runtime that executes the script in this editor — one source, no second copy to fall out of date."},sections:[g("The reference",{kicker:"Search it in place",lead:"Every section below is the generated documentation, in full. Type a function, a concept or a keyword: the filter searches titles and bodies and tells you how many sections matched. Enter jumps to the first match, Escape clears the filter, and Copy puts the section on the clipboard.",mount:"oakscript-docs"}),g("Reading a signature",{lead:"A signature is a contract: the name, then the arguments in the only order the interpreter accepts.",bullets:["Required arguments come before optional ones. A value that can be omitted is documented with its default — omitting it is not the same as passing null.","Series arguments accept a price series or a number. ta.rsi(close, 14) and ta.rsi(close, 14) inside a var block compute the same thing; the difference is how often the script re-runs.","A plot is not a value. plot() and plotshape() queue render output for the bar being executed; calling them inside a loop draws one marker per call, not one per bar.","Anything the reference does not name is not available. The interpreter has no hidden globals, so a typo fails loudly in Diagnostics instead of silently returning zero."],note:{kind:"info",title:"The reference is the agent’s list too",text:"The Trade Advisor is given the same builtin table, so a model it proposes can be checked here before you accept the preview. If the agent and the reference disagree, the reference wins."}}),g("From reference to a running model",{steps:[{title:"Find the function",text:"Search this chapter for the study or plot you need. Read the arguments and the example, not just the name."},{title:"Write the smallest script",text:"One plot and one condition is enough to prove the wiring. Add inputs only after the first version runs."},{title:"Run and read Diagnostics",text:"The editor reports the failing bar and the message. A runtime error belongs to the script, not to the chart."},{title:"Arm it, then size it",text:"A script loaded from the Signal Models menu becomes a running instance; its inputs live in Model Inputs, its metrics on the Dashboard."}]}),g("Why there is only one copy",{bullets:["The text here comes from the builtin registry at runtime. Editing the language without updating the registry fails the documentation coverage check.","The editor’s old floating panel is retired as a destination: every 📖 Documentation button opens this chapter instead, so there is one place to learn and one place to link.","Sections are stable enough to link: a deep link to this topic lands on the searchable reference, not on a screenshot of it.","Nothing here is a tutorial for a specific model. The Library chapter covers the ready-made scripts; this chapter covers the language they are written in."]})],cta:{label:"Open the OakScript editor",windowId:"editor"},related:["library","editor","workflow"]}],Zt=[{id:"backtest",title:"Backtest Studio",short:"Backtest Studio",glyph:"⏱",accent:"#2dffb3",group:"Research",tagline:"replay the idea before you trust it",summary:"Backtest Studio runs a signal model over bars with next-bar fills, costs, a stop/target layer and an in-sample / out-of-sample split. It shows the equity surface, the trades, a bootstrap fan, a manifest and a report.",why:"A chart can make almost any idea look plausible. A replay with honest fills and costs is the first place an idea has to survive contact with arithmetic. The split and manifest are what keep the result from becoming a story you tell yourself.",quick:["Next-bar-open fills","Paper costs applied","IS / OOS split","Manifest + report"],scene:{kind:"backtest",focus:"equity",caption:"The replay surface: headline metrics, equity with the OOS split, costs and the manifest."},sections:[g("Configure the run",{kicker:"Anatomy",lead:"Every control here changes the claim being tested. Read the run configuration back to yourself before pressing Run.",callouts:[{n:1,title:"Signal engine",text:"The script model and its primary settings. The engine picker loads the saved inputs and execution layer, so the replay matches what the model actually is."},{n:2,title:"Data",text:"Symbol, timeframe and bar count, plus the data-source policy. Fetch (strict) refuses to silently substitute synthetic bars; Synthetic is labelled and offline."},{n:3,title:"Execution layer",text:"Direction, size, stop-loss and take-profit modes and their values. This is part of the strategy, not a cosmetic setting."},{n:4,title:"Costs",text:"Commission and slippage inherited from the paper broker, so forward paper results and replay are comparable. The accounting never double-counts slippage."},{n:5,title:"Split",text:"The in-sample / out-of-sample boundary. The engine fits nothing here — the split is an evaluation boundary, not a training set."},{n:6,title:"Run",text:"Runs in a worker, reports progress and can be cancelled. Cancelling leaves the previous result intact rather than a half-written one."}]}),g("The controls, field by field",{kicker:"Reference",lead:"The toolbar is the run’s contract. Read it left to right before pressing Run; each field changes what the result is allowed to claim.",table:{head:["Control","Values","What it does"],rows:[["Symbol / Timeframe","Instrument and bar size","The series to replay. Timeframe changes the global chart timeframe too."],["Bars","Count","How much history is loaded for the run. Too few bars make a split meaningless."],["In-sample %","Default 70","Where the fit/evaluation boundary sits. The tail is not a second training set."],["Qty / Cash","Number","Position size and starting paper cash for the replay account."],["Data","Fetch (strict) · Auto · Synthetic","Strict stops on missing history; Synthetic is seeded and labelled on every result."],["Signals","Auto · Strategy.* · Plotted shapes","Which signal source the engine reads: strategy orders, plotted BUY/SELL shapes, or automatic detection."],["Direction","Long only · Short only · Long + Short","Permitted sides; both reverses an open position on an opposite marker."],["Include regime gate","On / off","Opt-in entry gate. Off by default, so an ungated run never borrows a live detector."],["Engine picker","Editor script or saved model","Loads the signal and its tuned inputs; the overrides here are the exact values replayed."],["Execution layer","Size, stop, take-profit, direction","How the signal becomes a trade. Changing it changes the strategy — re-run afterwards."],["Run / Cancel","Buttons","Runs in a worker with progress; cancelling leaves the previous complete result intact."]]},note:{kind:"tip",title:"Change one axis at a time",text:"If you change the split, costs and execution layer together, a better number tells you nothing about which change helped. Record the run after each single change."}}),g("Read the result in this order",{lead:"Headline metrics are the least informative part of a replay. Read the curve and the trades first; the summary will still be there afterwards.",steps:[{title:"Equity and drawdown",text:"The curve shows the shape of the experience, not just the destination. Long flat periods and sharp recoveries are information about the strategy and about your ability to hold it."},{title:"In-sample vs out-of-sample",text:"The split is marked on the curve and in the stat cards. A result that only exists on the left is a fitted result."},{title:"Trade log",text:"Sort by worst trade. If the result depends on one outlier, the edge is that trade, not the model. OOS rows are flagged so you can see whether the behaviour changed."},{title:"Costs and accounting",text:"Check that commission and slippage are the values you intended. A strategy that dies on realistic costs was never alive."},{title:"Bootstrap and distribution",text:"The bootstrap fan and P&L histogram show how much the result depends on the order of trades. A wide fan is a warning about sample size, not a prediction."},{title:"Manifest",text:"Verify recomputes the hash and compares the current script, execution settings and bar provenance with the run. A mismatch means the result no longer describes what is on screen."}]}),g("Metrics, in plain language",{table:{head:["Metric","What it says","How it misleads"],rows:[["Net P&L","Money after costs","One large winner can dominate it."],["Net %","Return on starting cash","Position sizing assumptions change it."],["Max drawdown","Worst peak-to-trough equity fall","A single spike can understate the pain of a long grind."],["Sharpe","Return per unit of volatility, annualised from bars","Assumes a distribution; short samples are noisy."],["Win rate","Share of profitable trades","A high win rate with large losses can lose money."],["Average win / loss","The payoff asymmetry","Ignores frequency; pair it with win rate."],["Profit factor","Gross wins ÷ gross losses","Sensitive to the largest wins."],["Trades","Sample size","Below ~30 trades, rank is mostly noise."]]},hints:["If two strategies have similar net P&L, prefer the one with the smaller drawdown and more trades. You have to live through the curve, not just the total."]}),g("The out-of-sample split and the bootstrap",{bullets:["The split is a boundary in time: the engine evaluates the left side and reports the right side separately. Nothing is fitted by the split itself.","Once you choose a model because the tail looked good, the tail has informed your choice. It remains consistency evidence, not a clean holdout — the report says this explicitly.","The bootstrap resamples trades to show how dependent the result is on ordering. Number of runs and the seed are explicit and saved with the draw.","Change the seed deliberately. A result that only survives one seed is a result about the seed.","The report and manifest are the durable record: a screenshot is not a reproducible artefact."],note:{kind:"warn",title:"The certificate certifies the procedure",text:"The backtest certificate checks that the replay was constructed honestly — no look-ahead, raw bars, costs applied. It does not certify that the returns will repeat. Nothing in this app is financial advice."}}),g("Pitfalls that produce beautiful lies",{kicker:"Guardrails",bullets:["Tuning on the whole series, then reporting the split as if it were untouched.","Using a display bar type for a test. Backtests deliberately fetch raw bars, because HA/Renko/range rewrite OHLC and timestamps.","Zero costs, or costs that do not match the paper broker. The optimizer will happily select the strategy that trades most.","Ignoring warmup bars: an indicator that needs 200 bars cannot be evaluated on the first 50.","Judging a parameter set by its best trade instead of its distribution. Read the ranked table and the sensitivity strip, not one row.","Forgetting that a saved model change invalidates older results. The manifest will catch it — if you verify."],hints:["Write one sentence before each run: “I expect this to fail because…” If the result surprises you, investigate the surprise before celebrating it."]})],cta:{label:"Show me Backtest Studio",windowId:"backtest"},related:["optimizer","regime","performance","saving"]},{id:"optimizer",title:"Optimizer Lab",short:"Optimizer Lab",glyph:"🎯",accent:"#b48cff",group:"Research",tagline:"sweep the whole space, then distrust the peak",summary:"Optimizer Lab sweeps every numeric input together across a cartesian grid — optionally including the execution layer — and ranks the variants by the objective you choose, with a 3D score landscape and a save-winner action.",why:"A single tuned result can be a coincidence. The optimizer shows the shape of the whole parameter space: a broad plateau suggests a real effect, while an isolated spike is usually a fitting artefact. Knowing which one you are looking at is the entire skill.",quick:["Full grid, not one axis","Up to 200 variants","Execution layer optional","Save winner as primary"],scene:{kind:"optimizer",focus:"table",caption:"The lab: score landscape, score distribution and the ranked variants that matter most."},sections:[g("What a sweep actually tests",{kicker:"Anatomy",callouts:[{n:1,title:"Landscape",text:"A projected view of score across the swept dimensions. Read the shape — ridges and plateaus are more trustworthy than a needle."},{n:2,title:"Distribution",text:"Every variant’s score. If the winner is far outside the bulk, ask what makes it special before believing it."},{n:3,title:"Ranked variants",text:"Rank, objective score, net %, Sharpe, trade count and the exact parameters. The baseline (current primary settings) is included so improvements are visible."},{n:4,title:"Winner action",text:"Save winner as primary settings applies the exact variant and its execution layer. It is a deliberate promotion, not a side effect of the run."},{n:5,title:"Execution layer toggle",text:"Include execution layer adds costs, sizing and bracket settings to the same grid. It multiplies the search space; use it when execution is genuinely uncertain."}]}),g("Choose an objective, then live with it",{lead:"The objective is the question. The optimizer will answer exactly the question you asked, including its blind spots.",table:{head:["Objective","It rewards","Watch out for"],rows:[["Net P&L / net %","Raw profit","Concentration in one trade or one regime."],["Sharpe","Return per unit of volatility","Assumes a distribution; punishes asymmetric payoff."],["Profit factor","Gross wins over gross losses","Very sensitive to a few large wins."],["Win rate","Frequency of profitable trades","Can prefer many small wins and one catastrophic loss."],["Calmar-like drawdown objectives","Return relative to pain","Short samples make drawdown noisy."]]},bullets:["The winner is only ranked among evaluable variants: a minimum trade count is enforced, so a 2-trade fluke cannot top the table.","The baseline row tells you whether the sweep found anything better than the settings you already had. Sometimes the honest answer is “no”.","Parameter sensitivity summarises how much the objective moves when each input moves. Flat inputs are candidates for fixing; sharp ones need scrutiny."]}),g("Run, read, promote",{steps:[{title:"Fix what is not being swept",text:"Keep the symbol, timeframe, bars, split and costs constant across the sweep. Otherwise you are comparing worlds, not parameters."},{title:"Start small",text:"Sweep the two or three inputs you actually believe matter. The grid grows multiplicatively; the run count is shown before you start."},{title:"Watch the run, not just the result",text:"Progress shows how many variants have been evaluated. Stop if the machine is struggling; a cancelled sweep leaves the previous result intact."},{title:"Read the shape",text:"Look at the distribution and the ranked table together. Is the top score an outlier, or the top of a broad region?"},{title:"Promote deliberately",text:"Save the winner only after re-running the chosen variant as a normal backtest and checking the OOS tail. The optimizer’s job was to nominate; Backtest’s job is to confirm."}],note:{kind:"warn",title:"The optimizer is an overfitting machine if you let it be",text:"Every additional axis increases the chance that the best row is noise. Prefer fewer inputs, coarser steps and a plateau over a peak. Then test the winner on data the sweep never saw."}}),g("Reading a winner responsibly",{kicker:"Practice",bullets:["Ask how many variants were evaluated. The best of 200 draws is not the same evidence as the best of 8.","Ask how many trades the winner has. A high score on 12 trades is a hypothesis, not a result.","Compare the top row with rows two through ten. If they share a region, the region is the finding; if they are scattered, the top row is a lottery ticket.","Re-run the winner with realistic costs and a different seed. If it evaporates, the sweep found noise.","Check whether the winning parameters are at the edge of a swept range. An edge winner is asking you to sweep further — or admitting the range was wrong."],hints:["Save the sweep’s report before promoting anything. It documents the alternative you did not choose, which is exactly what you will want in a month."]})],cta:{label:"Show me the Optimizer",windowId:"optimize"},related:["backtest","regime","ml","saving"]},{id:"regime",title:"Regime Detection Lab",short:"Regime Lab",glyph:"◈",accent:"#b48cff",group:"Research",tagline:"name the state, then decide whether to act in it",summary:"The Regime Lab composes market-state detectors from features, an estimator and a state count; fits them causally; evaluates them on a timeline, occupancy and forward outcomes; freezes them for a holdout; and ships them to the chart and the gate.",why:"Most strategies are conditional: they work in trends and bleed in ranges, or the reverse. A regime model makes that condition explicit and testable, so “the strategy is broken” can become “the strategy is being run in the wrong state”.",quick:["Compose · fit · evaluate · ship","Causal by construction","Holdout with permutation test","Saved models run everywhere"],scene:{kind:"regime",focus:"timeline",caption:"The Lab: a causal regime timeline, occupancy, forward outcomes and the library."},sections:[g("The workbench",{kicker:"Anatomy",lead:"A detector is three choices: what it looks at, how it clusters, and how many states it may use. Everything downstream is evidence about those choices.",callouts:[{n:1,title:"Features",text:"The causal inputs: trend, range, volatility and related measures. They are computed only from bars before the read, which is what makes the timeline honest."},{n:2,title:"Estimator",text:"HMM, k-means, Hurst, consensus, BOCPD and an experimental adaptive partner. The estimator decides how state boundaries are drawn."},{n:3,title:"States",text:"How many regimes the model may use. More states fit more detail and need more data; fewer states are easier to interpret and more stable."},{n:4,title:"Train & evaluate",text:"Fits only on bars before each read, then evaluates the sample. Nothing is saved by evaluating — saving is a separate action."},{n:5,title:"Evidence",text:"Timeline, occupancy and forward outcomes by state. The last one is the part that matters: does being in this state change what happens next?"}],hints:["Start with three or four states. A model with eight states will always find a story in the sample; it will rarely keep it."]}),g("Fit, evidence and the holdout",{steps:[{title:"Evaluate the sample",text:"Run Train & evaluate. Read the timeline first: does the state sequence match the visible structure, or is it flickering every few bars?"},{title:"Read occupancy",text:"If one state owns 85% of the sample, the model is mostly saying “normal”. That can be useful, but it is not a four-regime detector."},{title:"Read forward outcomes",text:"Each state gets a forward-return or outcome profile. The question is not “which state is best?” but “is the difference larger than the noise in this sample?”"},{title:"Freeze and hold out",text:"Run the holdout test: the model is fitted immediately before the split, frozen, and tested on the last 30% with a shuffled-label permutation test. Refits are disabled during the test."},{title:"Compare and export",text:"Compare saved runs the frozen holdout for each model on the same tail. Export evidence keeps the model and both results together."}],note:{kind:"info",title:"Per-model p-values are not corrected",text:"Comparing several models on one tail raises the chance that one looks significant by luck. Treat a single p-value near the threshold as a prompt to collect more data, not a verdict."}}),g("Shipping: chart, gate and other windows",{bullets:["Save model registers the detector. It immediately appears in the chart’s regime cloud picker, the live regime gate, Backtest Studio and Optimizer Lab. Nothing is enabled automatically.","Use on chart applies the saved model as the chart’s regime detector. The ribbon is causal; it never paints a state from a future bar.","The regime gate is opt-in and lives at the execution boundary. A signal can inherit the app’s detector and a pinned sensitivity, frozen at arm time so later slider edits cannot change a live model.","The regime at each entry is stamped on the fill at decision time and survives reloads and chart changes.","ML Labs can include the detector’s four causal columns (trend / range / volatility probability plus confidence) as supervised features.","The five starting examples (HMM, k-means, Hurst, consensus and BOCPD) are primers, not performance claims. The adaptive partner is experimental and is not seeded."]}),g("Using regimes without fooling yourself",{kicker:"Practice",hints:["A regime model describes the past state; it does not forecast the next one. Pair it with a transition estimate and a rule for the transition.","Judge a detector by whether it improves decisions in a backtest with costs, not by whether its timeline looks pretty.","Beware the state that only appears in the last 5% of the sample. It has almost no evidence and a lot of narrative power.","If the gate vetoes too much, the strategy may simply be unconditional. Test it ungated before blaming the regime layer.","Keep the state count stable across re-fits. Changing the number of states changes the meaning of every saved policy."],note:{kind:"warn",title:"Do not tune the holdout",text:"Once you change the model because the holdout disappointed you, the holdout has become training data. Record the attempt, then find a genuinely new tail."}})],cta:{label:"Show me the Regime Lab",windowId:"regime-lab"},related:["regime-sensitivity","backtest","ml","optimizer","saving"]},{id:"regime-sensitivity",title:"Master Sensitivity & the Regime Menu",short:"Sensitivity & regimes",glyph:"◉",accent:"#ffd43b",group:"Research",tagline:"one dial scales every detector; the menu is where they live",summary:"The chart’s regime menu holds ten shipped detectors plus every model saved from the Regime Detection Lab. Above them sits Master Sensitivity, a 0.50×–2.00× multiplier read by every detector when it prepares; directly below it, Regime brightness scales the painted layer without changing the classification. This guide explains both dials, every entry in the menu, and how a model you build in the Lab becomes a selectable regime source.",why:"The regime layer is only honest if you know which detector produced the label and what the sensitivity did to it. Treating “Trending” as a fact instead of one detector’s opinion at one sensitivity is how a regime filter becomes a false sense of safety. The dial is powerful precisely because it changes every model at once — so it needs one clear explanation.",quick:["0.50×–2.00× · 1.00× neutral","Regime brightness · 0–200%","10 shipped detectors","Saved Lab models join the same menu"],scene:{kind:"sensitivity",focus:"slider",caption:"The field-guide coin inside the detector dropdown, beside the master sensitivity readout, and the shared list of shipped and saved detectors."},sections:[g("The master dial",{kicker:"Anatomy",lead:"Master Sensitivity is the universal evidence dial for the regime system. It lives inside the chart’s regime menu, above the detector list, and applies to shipped methods and saved Lab models alike. Directly below it, Regime brightness controls only how strongly the regime layer is painted — the 2D bands, the ISO glow and the 3D fog. Neither is a per-window override; each analysis layer and live policy pins the sensitivity it prepared with, so a later slider move cannot rewrite a recorded run.",callouts:[{n:1,title:"The value",text:"A multiplier from 0.50× to 2.00×. 1.00× is the neutral baseline: the detector’s authored thresholds and calibration are used unchanged."},{n:2,title:"Higher — rule-based",text:"Relaxes the authored cuts on rule detectors, so a label can appear sooner and more often. More labels is not more information; it can also mean more noise."},{n:3,title:"Higher — learned",text:"HMM and k-means keep the same state labels; the dial recalibrates confidence only. It cannot turn one state into another, though a higher confidence can still pass a downstream confidence gate."},{n:4,title:"Lower",text:"Asks for stronger evidence everywhere. Rule-based labels become fewer and longer; learned confidence is stricter. More warm-up/unknown bars are normal."},{n:5,title:"When it is read",text:"At prepare time for the chart cloud, the live gate and every analysis layer. A replay or saved policy records the sensitivity it actually used."},{n:6,title:"Regime brightness",text:"A 0–200% display multiplier that never changes classification. At 0% the bands and fog disappear while the detector and ribbon keep running; at 200% a weak read is easier to see. It is global and also lives in the Scene Editor’s Regime layer section."}],hints:["Change sensitivity and the detector together only when you are exploring. To judge one, hold the other fixed.","The dial is global for live and chart reads. A window’s pinned layer sensitivity is a separate, reproducible copy — do not expect moving the master to change a completed replay."]}),g("Every shipped detector",{lead:"These ten are built in. Each returns trending, ranging or volatile with a confidence and a method-specific phase. The phase is the useful detail: “Volatility Burst” and “Squeeze” are both volatile-adjacent but describe different moments.",table:{head:["Detector","What it reads","Phases"],rows:[["ADX / ATR Pressure","Wilder directional strength against ATR expansion","Trend Impulse · Balanced Range · Volatility Burst"],["Efficiency Persistence","Kaufman efficiency, EMA alignment and RSI extremes","Persistent Travel · Choppy Balance · Reversal Pressure"],["Volatility Structure","Bollinger-bandwidth percentile and EMA slope","Squeeze · Volatility Expansion · Post-Release Drift"],["Volume Pressure Balance","CLV money-flow slope and VWAP deviation","Accumulation · Distribution · Equilibrium"],["MACD Momentum Cycle","Zero-line regime plus histogram slope","Momentum Acceleration · Momentum Breakdown · Crossover Inflection"],["Stochastic Phase","Stochastic %K/%D position and cross","Overbought Thrust · Oversold Washout · Neutral Churn"],["Regression Channel Slope","Normalised least-squares slope and channel position","Upper-Band Ride · Trend Pullback · Lower-Band Decline · Channel Reversion"],["Market Structure Pivots","Confirmed swing highs and lows","Higher-High Sequence · Lower-Low Sequence · Balanced Swings"],["Variance Ratio","4-bar return variance against 1-bar variance","Trend Persistence · Mean Reversion · Random-Walk Chop"],["VWAP Anchor","Z-scored distance from VWAP","Premium Extension · Discount Stress · VWAP Equilibrium"]]},note:{kind:"info",title:"The menu lists detectors, not individual states",text:"A custom model with four states is still one entry in the menu. Its states are produced by that model at read time and appear on the ribbon/timeline; they are not separate selectable regimes."}}),g("How a new detector joins the menu",{kicker:"Workflow",steps:[{title:"Build in the Lab",text:"Open Regime Detection Lab, choose the features, estimator, state count and minimum run, then name the model. Workbench changes are a draft until you save."},{title:"Save model",text:"Save registers the detector in the runtime registry and persists it on this device (local storage key dafe_regime_models_v1). Select a saved model in the library to load it, then Update model to save changes; New starts a fresh draft without touching the library."},{title:"Reopen the chart menu",text:"The chart dropdown is rebuilt from the live registry each time it opens. Built-ins come first, then saved models; a newly created save appears at the top of that group, while updating an existing model keeps its place. No restart or re-login is needed."},{title:"Select and verify",text:"Pick it, then check the ribbon’s phase/confidence and the Regime Lab timeline. Use on chart applies the saved model as the chart cloud detector; nothing is enabled automatically."},{title:"Remove when done",text:"The Lab library uses a two-step delete: press delete, then Confirm. The detector disappears from every picker immediately. Export the library first if the model matters."}],note:{kind:"tip",title:"The five starters are examples, not evidence",text:"HMM, k-means, Hurst, consensus and BOCPD starters exist to show the shape of a model. The adaptive partner is experimental. None of them is a performance claim, and saving one does not validate it."}}),g("The Regime Detection Lab connection",{bullets:["The Lab is the composer and referee: it fits causally, evaluates the timeline, occupancy, forward outcomes and a frozen holdout, and only then lets you ship a model.","A saved model resolves wherever a detector id is accepted — the chart cloud, the live regime gate, each analysis window’s opt-in layer, and the Optimizer’s method axis when it is the edited baseline.","Every path reads the active Master Sensitivity at prepare time; a policy pins the value it ran with. The Lab prints the master value in its header and result notes so a comparison is never ambiguous.","The chart menu’s “Suggest:” label is advice for the current state, not an automatic switch. You still choose the detector; the suggestion can be ignored.","The live gate is opt-in. Turning it on gates entries; it does not turn the chart visual on, and it does not train anything.","Regime at entry is stamped on the fill at decision time and survives reloads. That stamp is how you audit a trade against the state that allowed it."],note:{kind:"warn",title:"A saved model is not a shipped edge",text:"Saving changes availability, not validity. A model that looked good in-sample still has to survive the holdout, costs and forward outcomes. The menu makes it easy to select; the evidence decides whether you should."}}),g("Choosing a sensitivity without fooling yourself",{hints:["Start at 1.00×. Record the state occupancy and transition rate before moving the dial.","Sweep sensitivity on the same bars and detector, one step at a time. If every setting looks plausible, the detector is not adding discrimination.","Judge the result on decisions — a gated backtest with costs, or forward outcomes by state — not on how convincing the ribbon looks.","If one state owns most of the sample, lower the state count or simplify the features before raising sensitivity to invent activity.","Keep a sensitivity you intend to trade pinned in the policy. A live model that silently follows today’s slider is not reproducible.","Do not tune sensitivity against the holdout. Once you do, that tail is training data."],note:{kind:"info",title:"What higher sensitivity does not do",text:"It does not add history, fix a missing warm-up, make a weak feature predictive, or turn a learned estimator’s confidence into a calibrated probability. For rule detectors it moves the evidence bar; for learned detectors it recalibrates confidence without changing the state label."}}),g("Troubleshooting the menu",{bullets:["No regime menu: the chart must have enough bars for the detector’s warm-up and the ribbon visual must be enabled. A null read hides the label rather than inventing one.","Saved model missing: confirm it was saved (not only evaluated), then reopen the dropdown. If it was deleted, every picker drops it immediately; use Export library before deleting.","Sensitivity seems to do nothing: you may be looking at a completed replay with a pinned value, or at a learned estimator where the dial calibrates confidence rather than moving a threshold.","Every read is the same state: inspect occupancy in the Lab. A dominant state can be real; it can also mean the model has too few effective features or too many states for the sample.","The live gate behaves differently from the chart: the gate is opt-in, can have its own detector, and pins its sensitivity at arm time. Compare the policy, not just the ribbon."]})],cta:{label:"Show me the Regime Lab",windowId:"regime-lab"},related:["regime","chart","backtest","ml"]},{id:"ml",title:"ML Labs",short:"ML Labs",glyph:"🧠",accent:"#00fff0",group:"Research",tagline:"learned models, measured against boring baselines",summary:"ML Labs trains supervised signal models (GBM, MLP, Logistic, LSTM) and reinforcement-learning policies (tabular through DQN variants) on your bars, then reports validation accuracy, feature importance, learning curves and policy edge versus always-long and always-flat.",why:"A model that cannot beat a trivial baseline is not adding information. ML Labs is built around that comparison: it shows the held-out gap, the features doing the work, and whether the policy actually earns anything after costs.",quick:["Four supervised model types","Seven RL algorithms","Held-out gap + features","Use in OakScript by id"],scene:{kind:"ml",focus:"diagnostics",caption:"Training controls, features, the learning curve, the model registry and policy baselines."},sections:[g("Two families of model",{kicker:"Orientation",lead:"Supervised models predict a target from features. RL policies choose an action to maximise a reward. They answer different questions and are validated differently.",callouts:[{n:1,title:"Training bar",text:"Symbol, timeframe, horizon, train percentage, model type and target. Every field changes the claim being trained."},{n:2,title:"Features",text:"The measured inputs, including optional causal regime columns. Feature importance is a description of this sample, not a law of markets."},{n:3,title:"Learning curve",text:"Train versus held-out performance. A widening gap is overfitting; both lines flat and low is underfitting."},{n:4,title:"Registry",text:"Saved models with their manifest: dataset rows, train split, settings and metrics. Copy the id or use it directly in a script."},{n:5,title:"Policy baselines",text:"RL results are shown against always-long and always-flat. An agent that cannot beat both after costs has learned nothing useful."}]}),g("Training a supervised model",{steps:[{title:"Pick the target and horizon",text:"Direction or return over N bars. The horizon is part of the hypothesis; a 5-bar direction model is not a day-trading model by default."},{title:"Set the split",text:"Train % decides how much of the sample fits the model. The remainder is held out and never used for fitting. Keep it large enough to matter."},{title:"Choose a model class",text:"GBM for tabular robustness, MLP for flexible nonlinearity, Logistic for an interpretable linear baseline, LSTM for sequence structure. Start simple."},{title:"Train and read the diagnostics",text:"Validation accuracy versus the majority-class baseline, the train-to-held-out gap, top features and the learning curve. A high training score with a wide gap is memorisation."},{title:"Save with provenance",text:"The registry keeps the dataset, split, settings and metrics. Export the record if the model matters; an id alone is not a backup."}],note:{kind:"info",title:"Training needs the backend",text:"The browser does not train. The Python backend runs the job, reports the device (GPU or CPU) and its capabilities, and refuses model types the machine cannot serve. Training never blocks the chart."}}),g("Reinforcement learning, honestly",{bullets:["Algorithms: tabular Q, SARSA, DQN, Double DQN, Dueling DQN, Recurrent DQN and an ensemble. State can be core or extended; reward can be raw P&L or risk-adjusted.","Replay can be uniform or prioritized. Bins discretise the continuous state for tabular methods. Episodes control how long training runs.","The policy is judged against always-long and always-flat. The edge bar shows the excess; a negative excess is a result, not a failure of the UI.","Reward shaping is a design choice. A risk-adjusted reward will choose a different policy than raw P&L even on identical data.","A policy trained on one symbol/timeframe is a policy for that distribution. Applying it elsewhere is a new experiment."],hints:["If the policy only wins by being long during a bull sample, the baseline will expose it. That is why the baseline is on the panel."]}),g("Using a model from OakScript",{lead:"A trained model is addressed by id. The script asks it for a prediction or an action at each bar; the model is not retrained inside the chart.",code:{caption:"Two ways to consume a trained model. The id comes from the registry; until it resolves, the call returns a neutral value rather than a fabricated edge.",text:`// Supervised model: probability / direction for this bar
p = ml.predict("gbm-spy-1h-direction")

// Reinforcement policy: an action for this state
a = rl.action("dqn-spy-1h-core")

plot(p, "Model probability", "#00fff0")
alertcondition(p > 0.6 && a == 1, "Model agrees long")`},bullets:["Models are stored on the backend, not in the browser. Moving a script to another machine without the model store leaves the id unresolved: the call returns a neutral 0.5 probability or 0 action so the chart keeps rendering. A neutral value is not a signal — check the registry before using it.","The model was trained on a specific symbol, timeframe and horizon. Feeding it a different distribution is allowed, but it is a new test.","Regime features can be included at training time. If you later use a custom Lab detector as the regime source, train and predict must use the same source."],note:{kind:"warn",title:"Do not let the model see the future",text:"A feature computed with future bars, a target that peeks, or a split that leaks rows across the boundary will produce a beautiful held-out score that means nothing. The provenance record exists so you can inspect exactly what was used."}})],cta:{label:"Show me ML Labs",windowId:"ml-lab"},related:["regime","backtest","editor","saving"]}],ea=[{id:"oakguard",title:"OakGuard",short:"OakGuard",glyph:"⬢",accent:"#2dffb3",group:"Intelligence",tagline:"the referee the editor model cannot see",summary:"OakGuard finds scripts that are quietly broken, asks the editor model to write one declarative rule per bug class, and lets an independent referee score that rule against hidden broken variants and a known-good corpus. Only a rule that catches everything without false alarms is promoted.",why:"AI-written code can compile, pass a type checker and still never fire. The dangerous failures are silent. OakGuard turns “the chart looks fine” into a measured claim: which broken variants were caught, how many were held out, and what the rule cost in false alarms.",quick:["Runtime evidence, not vibes","Hidden variants","0 false alarms to promote","Rules enforce everywhere"],scene:{kind:"oakguard",focus:"referee",caption:"The loop: oracles prove a bug, the model proposes a rule, the referee judges it, the playbook enforces it."},sections:[g("The problem it exists to solve",{kicker:"Why",lead:"A breakout compared with a window that includes the current bar can never fire. A length of zero computes nothing. A misspelled builtin returns zero. The chart still looks plausible.",bullets:["Static checkers only catch bugs someone already thought of. OakGuard learns new checks from runtime evidence and proves each one before it goes live.","The editor model is the rule proposer: it sees the script and the evidence, and answers in a fixed rule language as schema-constrained JSON. Data, never code.","The referee is independent of the model. It scores the rule against broken variants (some held out) and the known-good script corpus.","Rejected rules come back with evidence: the reason, the visible variants missed and the false-positive line. The model may revise.","Promoted rules run inside the validator used by the editor, the agent’s fix loop and the backtest pre-flight — for every script from then on."]}),g("The loop, step by step",{kicker:"Anatomy",callouts:[{n:1,title:"Oracles",text:"Run a script on four synthetic markets (2,400 bars) and prove it broken: an output that is never finite, a signal that never fires. The baseline validator accepted it."},{n:2,title:"Proposer",text:"The editor model receives the script and the evidence and returns exactly one rule in the fixed language. It never sees the held-out variants."},{n:3,title:"Referee",text:"Scores the rule against broken variants of the same bug and the known-good corpus. Promoted means every visible and held-out variant caught, with zero false alarms."},{n:4,title:"Playbook",text:"The promoted rule becomes part of the validator. It enforces on every new script, not just the one that produced it."},{n:5,title:"Cost and evidence",text:"Every exchange records the model, prompt hash, tokens and cost. The recorded judge run is replayed, not re-executed."}]}),g("What the referee proves — and what it does not",{lead:"The gates are fixed; the counts belong to the run you loaded. The panel reports the actual numbers, and a different playbook or draft model will produce different ones. This is what a pass means.",table:{head:["Gate","Pass condition","Why it matters"],rows:[["Coverage","Every visible and held-out broken variant caught","The rule generalises beyond the evidence the proposer could see."],["Held-out","Every held-out variant caught","The rule was not fitted to examples the model never saw."],["False alarms","Zero on the known-good corpus","No legitimate script was rejected by the rule."],["Rejected rules","Flawed drafts stay rejected","The referee is not a rubber stamp."],["Curve","Held-out drafts flagged before they run","The learned rules catch silent runtime escapes, not just static ones."]]},note:{kind:"warn",title:"Scope of the guarantee",text:"“No false alarms” means none on the known-good corpus, not on every script anyone could write. The oracles run synthetic markets, so a legitimately rare signal could look dead. The rule language has three families; a bug no family can express is found by the oracles but cannot be learned yet."}}),g("Replay, live and the cost of proof",{steps:[{title:"Replay the recorded run",text:"Replays the recorded proposer text and re-grades it with today’s referee. Fast, offline, and honest about being recorded. Verdicts are never replayed."},{title:"Run live when you configure a model",text:"A live run calls the editor model through the backend, proposes rules, scores them and promotes the winners. It takes a minute or two and shows the cost."},{title:"Read the transcript",text:"The panel keeps the model, prompt hash, tokens and cost per exchange. A result you cannot audit is not a proof."},{title:"Reset the playbook when experimenting",text:"Resetting restores the starting state so a demo or a test does not inherit earlier promotions. Do it deliberately; promoted rules are real enforcement."}],hints:["Run OakGuard after the editor agent writes a new model, not only when something looks broken. A silent defect is cheapest to catch before the model has a track record.","The replay is the demo path: it needs no key and proves the referee logic. The live path is the proof that the current model can write rules for the current evidence."]})],cta:{label:"Show me OakGuard",windowId:"oakguard"},related:["editor","backtest","performance","troubleshooting"]},{id:"performance",title:"Performance & Review",short:"Performance",glyph:"📊",accent:"#ffd43b",group:"Intelligence",tagline:"what the paper account is actually doing",summary:"Performance & Review reads the live paper account: equity, realised and unrealised P&L, fills, round trips, execution quality, rule-based findings, forward-vs-backtest divergence and an advisor review, with PDF and email reports.",why:"Forward results are the only numbers nobody tuned. They are also the easiest to misread: a P&L total hides slippage, one position hides concentration, and a losing week hides whether the process was followed. This window separates those.",quick:["Live paper only","Round trips reconciled","Rule-based review first","Exportable report"],scene:{kind:"performance",focus:"roundtrips",caption:"The review surface: account metrics, equity and drawdown, execution quality, round trips and reports."},sections:[g("The account, not the story",{kicker:"Anatomy",lead:"Every number here comes from the paper broker’s ledger. The window does not infer a balance from the chart, so it can disagree with what you expected — and that disagreement is the point.",callouts:[{n:1,title:"Headline metrics",text:"Equity, realised and unrealised P&L, win rate and profit factor. Read them after the curve, not before."},{n:2,title:"Equity & drawdown",text:"The account curve with drawdown shading. Peak-to-trough is the number that describes how the account felt, not the largest losing trade."},{n:3,title:"Execution quality",text:"Slippage, commission, round-trip count and average hold. These are costs and behaviour, not predictions."},{n:4,title:"Round trips",text:"Entry-to-exit matches from the ledger, reconciled so a partial fill is not mistaken for a new position. Each row is evidence of what happened."},{n:5,title:"Review",text:"Rule-based findings come first, then the advisor can read the page. The review is a challenge to your assumptions, not a score."}]}),g("Round trips, costs and reconciliation",{bullets:["A round trip is built from fills, not from signals. The trade log shows what the broker did, which is the only thing that affects the account.","Slippage is recorded per fill and reported separately from commission. The accounting is verified to reconcile with broker cash without double-counting.","A position can be closed from the Trading panel or by the model. Both produce fills, and both appear here identically.","Forward-vs-backtest divergence is advisory. It is deliberately quiet until there are enough forward trades, because a mismatch can be decay, a different feed or an execution-model difference — the flag does not decide which."],note:{kind:"info",title:"Paper is still a simulator",text:"The paper broker models costs and slippage, not queue position, partial fills in a thin book, or your own reaction to a drawdown. Treat a good paper record as “ready for a smaller live experiment”, not as proof of live returns."}}),g("The review workflow",{steps:[{title:"Read the rule-based findings",text:"They are deterministic and reproducible: concentration, sample size, cost drag, divergence readiness, drawdown character. Start there before asking a model."},{title:"Ask the advisor to review the page",text:"The pinned agent chat sees the performance window and the chart. Ask what would falsify the current read, not for permission to feel good."},{title:"Compare like with like",text:"Check that the backtest used the same costs, symbol, timeframe and execution layer. A forward result compared with a cheaper replay is not a comparison."},{title:"Export the report",text:"The report carries the metrics, the curve and the provenance. Email it to yourself as a dated record; a screenshot is not a report."}]}),g("Numbers that deserve a second look",{kicker:"Practice",hints:["A 70% win rate with a negative profit factor means the losses are larger than the wins. Read payoff, not accuracy.","A flat equity curve with high turnover is a cost problem, not a signal problem. Check slippage and commission before changing the model.","A drawdown that is deeper than the backtest’s is a sizing or execution difference first, and a decay story second.","One symbol dominating the P&L is concentration. The account may be one trade away from giving it back.","If forward and backtest disagree immediately, suspect the feed or the execution layer before concluding the edge is gone."],note:{kind:"warn",title:"Not financial advice",text:"This window measures a simulated account. It does not know your risk tolerance, your obligations or your tax position, and it cannot decide whether a position is appropriate for you."}})],cta:{label:"Show me Performance",windowId:"performance"},related:["trading","backtest","alerts","advisor"]},{id:"alerts",title:"Signal Alerts",short:"Signal alerts",glyph:"🔔",accent:"#ff6b8b",group:"Intelligence",tagline:"why it fired, at the bar it fired",summary:"Alerts records every firing from alertcondition() and alert() with the script’s own variable values at that bar, the chart location and the timestamp. The history is capped at 100, and a first run backfills it without a notification storm.",why:"A notification that says “signal” is nearly useless. A notification that says the ATR, RSI, regime and close at the exact bar is evidence. This window exists so you can reconstruct the decision without asking a model or recomputing on today’s data.",quick:["Fire-time variables","Chart location","Newest 100 kept","New firings notify"],scene:{kind:"alerts",focus:"provenance",caption:"The firing marks on the chart, the history on the right, and the variable provenance underneath."},sections:[g("How a firing is created",{kicker:"Anatomy",callouts:[{n:1,title:"Where it fired",text:"Firings are marked on the chart at the bar that produced them, so the visual context and the log agree."},{n:2,title:"History",text:"Newest first, capped at 100 entries. Each row names the symbol, time and condition that fired."},{n:3,title:"Fire-time variables",text:"The script’s own values at that bar — ATR, RSI, regime, close, whatever the condition used. This is the “why”."},{n:4,title:"Rules",text:"The alert condition itself. A condition that can never be true is a dead signal; the editor diagnostics catch that before the alert history fills with nothing."}],note:{kind:"info",title:"History is silent; new firings are not",text:"The first evaluation of an indicator backfills its historical firings into the log without firing a notification for each bar. After that, each alert that is new since the previous evaluation can raise a tone, a storyboard entry and a browser notification. Gate noisy conditions yourself; the window keeps the record, not a mute button."}}),g("Writing an alert that says something",{lead:"An alert should carry the decision context, not just the boolean. OakScript lets the condition and the message be separate.",code:{caption:"A condition plus a message. The variables the script computed are captured with the firing, so the history explains itself.",text:`atr = atr(high, low, close, 14)
rsiVal = rsi(close, 14)
bull = crossover(ema(close, 20), ema(close, 50))

alertcondition(bull && atr > 1.0 && rsiVal < 72,
  "Trend cross · ATR " + atr + " · RSI " + rsiVal)`},bullets:["Make the condition rare enough to mean something. A cross of two EMAs on every bar is noise; a cross with a volatility and momentum filter is an event.","Include the variables you would otherwise have to look up later. An alert that says “+1.2 ATR, RSI 68, regime Trending” is a note to yourself.","The Alerts window is also the fastest way to debug a script that never signals: an empty history plus a dead-signal diagnostic usually explains it in one look.","Alerts do not place orders. They are notifications and records; execution stays in the Trading panel and the execution layer."],hints:["Use alerts to audit a model during forward observation. If the alert history and the paper trades disagree, you have learned something about the execution layer."]}),g("Limits and good behaviour",{table:{head:["Limit","Why it exists","What to do"],rows:[["100 newest entries","The log stays readable and bounded","Export or review older behaviour in a backtest instead"],["First run backfills silently","Prevents a notification storm from old history","Read the history; later runs announce only new firings"],["Every new firing can notify","A new firing is an event you asked to see","Write a specific condition; gate on barstate.isconfirmed for closed bars"],["No automatic dedupe","Repeated conditions are still separate events","Make the condition specific instead of relying on a throttle"]]},hints:["An alert is a hypothesis about what you need to know. If you ignore a particular alert repeatedly, remove it. A noisy system trains you to ignore the important one."]})],cta:{label:"Show me Signal Alerts",windowId:"alerts"},related:["editor","performance","trading","chart"]},{id:"synthetic",title:"Synthetic Information Lab",short:"Synthetic lab",glyph:"🧪",accent:"#7ce8ff",group:"Intelligence",tagline:"a controlled market you can replay exactly",summary:"A standalone, backend-free page that generates a seeded market with adaptive drift, volatility and regimes, exposes every parameter, shows the generator’s own information state, and exports the exact stream as a PDF, HTML, JSON or email report.",why:"Real history cannot be re-run from a seed, and it cannot be tuned. The synthetic lab gives you a distribution you control, with the same seed producing the same bars — useful for demos, teaching, pipeline tests and stress tests that must be reproducible.",quick:["No backend required","Seeded and repeatable","Every parameter exposed","Report says simulated"],scene:{kind:"synthetic",focus:"stream",caption:"Parameters on the left, the generated stream in the middle, information state and export on the right."},sections:[g("What it is — and is not",{callouts:[{n:1,title:"Parameters",text:"Drift, volatility, regime persistence, jump intensity and the seed. Every control rebuilds the stream from the same generator."},{n:2,title:"Stream",text:"Generated candles with regime shading. Play replays it, Step advances one bar, Seed draws a new random seed, Reset restores defaults."},{n:3,title:"Information state",text:"The generator’s own read of what it made: entropy, persistence and clustering. It describes the simulation, not the market."},{n:4,title:"Export",text:"The exact stream as a PDF, HTML or JSON report, or by email. The report says simulated on its face, every time."}],note:{kind:"warn",title:"A positive result here is a property of the seed",text:"Generated bars are not historical prices. A strategy that makes money on a synthetic stream has demonstrated that it can trade that distribution — nothing about the real market. The report is designed to be impossible to mistake for a backtest of history."}}),g("A reproducible experiment",{steps:[{title:"Fix the seed",text:"The seed is the identity of the stream. Note it, or leave it in the report; without it the experiment is not reproducible."},{title:"Change one parameter",text:"Raise volatility or jump intensity and rebuild. The difference in the stream is the effect of that parameter, not of a new random draw."},{title:"Export before analysing",text:"The exported JSON contains the stream and the parameters. That is the artefact you can hand to a reader or feed into another tool."},{title:"Test the pipeline, not the edge",text:"Use the lab to verify that a new indicator, alert or report path handles a controlled distribution. Do not use it to rank strategies for the real market."}]}),g("Where it fits in the terminal",{bullets:["The lab is a separate page because it must work with no backend, no account and no live feed. It owns no terminal state and cannot corrupt a research run.","The main chart can also use a labelled synthetic stream when no feed is available. That is a fallback, not the same thing as this lab; the status bar and the report both say which one you are on.","A synthetic stream is useful for debugging regime detectors: you know the true state sequence because you generated it. Compare the detector’s timeline to the generator’s shading.","Nothing in the lab can promote a model, change a primary setting or place an order. It is an isolated instrument."],hints:["For teaching, generate two streams that differ only in one parameter and ask a reader to identify which is which. If the difference is invisible, the parameter probably does not matter at that scale."]})],cta:{label:"Open the Synthetic Lab",windowId:"synthetic"},related:["chart","regime","backtest","troubleshooting"]}],ta=[{id:"demo",title:"Demo and live modes",short:"Demo & live",glyph:"◌",accent:"#ffd43b",group:"System",tagline:"what this page generates, and what the installed app does live",summary:"The hosted demo runs the whole terminal in the browser on generated market data. Everything that needs a backend — a model, a web search, a live feed, a provider key or a broker — says so and, where it can, shows a labelled recorded example. The installed app runs the same surfaces on live data and your own connections.",why:"A screenshot from the demo must never be mistaken for live analysis. Every generated bar, recorded reply and sample headline is labelled at the point of use; this chapter is the line between the demo and a live deployment.",quick:["Generated bars","Paper orders","Labelled examples","Live keys and broker in the app"],scene:{kind:"terminal",caption:"The demo is the same terminal with generated data and labelled examples in place of the backend."},sections:[g("What runs for real",{bullets:["The chart, drawings, volume profile (including anchored VPVR, sessions, naked POCs and interactive bins), adaptive price axis, Regime Lab, Scene Editor, backtest and paper trading are the same code as the installed app.","Paper orders use the same fills, commission and slippage model as the live app. They never leave the browser and never touch a broker.","The OakGuard replay re-grades a recorded Muse Wonder run with today’s referee; the verdicts are recomputed, never replayed."]}),g("What is a labelled example",{bullets:["Trade Advisor replies, web-search context and the 👁 visual check are fixed recorded examples in the hosted build. Each one says SYNTHETIC DEMO on its face, and the editor previews a valid example script through the real validator and permission path.","Voice transcription needs the local backend, so the demo says that instead of inventing a transcript.","No example is presented as a live answer, a current headline or advice. If a result does not carry the label, it came from the client itself."]}),g("Run it live",{steps:[{title:"Start the backend",text:"Run `npm run backend`, then open the terminal from loopback so it can reach the local server."},{title:"Add your keys",text:"Settings → LLM Configuration and Data Providers hold the provider, model and key for each role. Keys stay encrypted on your machine."},{title:"Connect data and broker",text:"The chart reads your configured live feed. Paper trading uses the in-app broker; the mobile app connects a live Tradovate account."}],note:{kind:"tip",title:"The demo is not a mode of the live app",text:"`?backend=none` only replaces the backend with immediate failures and the labelled examples. Every window, shortcut and calculation is the same build."}})],related:["settings","advisor","synthetic","oakguard"]},{id:"settings",title:"Settings",short:"Settings",glyph:"⚙",accent:"#7ce8ff",group:"System",tagline:"every terminal-wide choice, in one rail",summary:"Settings holds the terminal’s identity, models, data providers, paper execution costs, appearance, utilities and hotkeys. The focus rail shows one group at a time; All shows everything; Save writes the form.",why:"Most “the data looks wrong” problems start here: a provider without a key, an advisor role pointed at an unreachable model, a paper account with unrealistic costs. A five-minute pass through this panel makes every downstream number more trustworthy.",quick:["Six groups + All","Keys are encrypted at rest","Guide lives here","Save writes the form"],scene:{kind:"settings",focus:"guide",caption:"The settings rail, the new Guide button, and two representative cards."},sections:[g("The rail and the cards",{kicker:"Anatomy",callouts:[{n:1,title:"Focus rail",text:"Account, LLM Configuration, Data Providers, Trading Accounts, Display, Utilities and All. It only chooses which cards are visible — every control keeps its id and its listeners."},{n:2,title:"Guide",text:"The button above the group rail opens this manual. It is an action, not a settings group, so it never changes the selected card — and the rail stays with its parameter screen."},{n:3,title:"Cards",text:"Related controls are merged into one card per job: one LLM card for both roles and their keys, one data card for the provider registry and the feed source, one trading card for broker credentials and paper costs."},{n:4,title:"Save Settings",text:"Writes the form. Keys have their own Save/Test/Clear controls inside the provider cards, because a key is validated against the provider, not against the form."},{n:5,title:"Info button",text:"The gold “i” in the header opens this field guide without leaving the panel."}]}),g("What lives in each group",{table:{head:["Group","Controls","Why it matters"],rows:[["Account","Signed-in identity, profiles on this device, sign out","The launch sheet creates an account; this is where the terminal shows it and removes stale profiles."],["LLM Configuration","Provider + model for the Advisor and the OakScript Coder; Agentic API Keys; token pricing overrides; voice","Two roles can use different providers. A saved key that was never tested reads “key saved, not tested”."],["Data Providers","Provider registry, presets, base URL, custom REST mapping, Test, feed source","The chart’s feed is chosen here. “Connected” means a test fetched real SPY bars through the adapter."],["Trading Accounts","Tradovate credentials, demo/live environment, paper starting cash, commission, slippage, chart markers","Paper costs are inherited by research. Nothing here sends a real order."],["Display","Background, signal markers, 3D scene, interface glow","The visual system. Interface glow recolours the whole HUD from one hue."],["Utilities","OakGuard, Glass Ledger (audit trail), Storyboard, Accessibility, Hotkeys","Verification, history, narration, colourblind palette, sound cues and the master shortcut toggle."]]}}),g("Providers, keys and roles",{lead:"The LLM card is the one place people get stuck. This is the working order.",steps:[{title:"Pick a provider slot",text:"Choose the hosted provider or the local/Ollama option for the role you are configuring. Meta models need the Meta Model API slot specifically; a custom endpoint with the same URL is a different slot."},{title:"Paste and save the key",text:"The backend encrypts it and returns only a mask. The browser never receives the real value after saving."},{title:"Press Test",text:"The test fetches the provider’s model list and runs a real one-shot completion. Only then does the card read Connected."},{title:"Assign each role",text:"The Trade Advisor and the OakScript Coder each have a provider and model. Use the dropdown that matches the provider you tested."},{title:"Save the form",text:"Role assignments and preferences are written by Save Settings. A key is already persisted by its own Save."}],note:{kind:"warn",title:"A key is not a connection",text:"A saved key can still be rejected by the provider, rate-limited or pointed at a model your account cannot use. Test is the only status that means the path works end to end."}}),g("Display, glow and accessibility",{bullets:["Background: Stars, Particles, Graph or Plain. This is the 2D canvas behind the chart, separate from the 3D scene.","Signal markers: size, brightness, offset and shape (arrows, orbs or diamonds). They apply to every model at once, so a marker you tune is consistent across scripts.","3D scene: the same uniforms the Scene Editor exposes for the upper chart. The editor adds the lower deck and per-pane targets.","Interface glow: one hue recolours the toolbar, panels, dock tabs, header controls and cards. The brightness slider scales the whole system without changing the hue.","Accessibility: a colourblind-safe blue/orange palette for buy/sell and alerts, plus optional sound cues for alerts and fills. Hotkeys have their own master toggle in Utilities."],hints:["If the interface looks “washed out” after a theme change, check Interface Glow before changing your monitor. The glow colour is applied to borders and shadows across the HUD."]}),g("Records, narration and accessibility",{kicker:"Utilities",lead:"Three utilities share one principle: keep a record you can audit, a story you can read, and an interface you can use.",bullets:["Glass Ledger is a tamper-evident, hash-chained log of trade fills and signal-model saves and deletes. Open it from Settings → Utilities → View Glass Ledger. Use it to answer “when did this model change?” without relying on memory.","Storyboard is a chronological log of noteworthy moments. Pin your own note after a decision, or let fired alerts pin themselves. It is a journal, not the trade ledger.","Accessibility provides a colourblind-safe blue/orange palette for buy/sell and alerts, plus optional sound cues for alerts and fills. The hotkey master toggle lives in the same Utilities group.","The Guide respects reduced-motion preferences: when motion is reduced, its diagrams, fades and marching highlights stay still rather than animating."],note:{kind:"tip",title:"Audit trail versus journal",text:"Glass Ledger is the append-only record of fills and model changes; Storyboard is the human narrative around them. Use the first to verify, the second to remember why."}}),g("Saving and the Guide button",{steps:[{title:"Make the change",text:"Edit the card. Nothing is committed until you save, except provider keys, which have their own controls."},{title:"Save Settings",text:"The button at the bottom of the body writes the form and shows a status line."},{title:"Open the Guide",text:"The Guide button above the group rail opens the master manual. Its field-guide mode is the same content scoped to the settings panel."},{title:"Close and re-open to verify",text:"A saved setting should survive a reload. If it does not, the backend may be unreachable and the form is running in local-only mode."}],note:{kind:"tip",title:"Settings is a menu, not a window",text:"It sits in the menu layer above floating windows and remembers its position. Closing it does not stop the chart, a running backtest or the paper broker."}})],cta:{label:"Show me Settings",windowId:"settings"},related:["advisor","saving","hotkeys","deck"]},{id:"advisor",title:"The Trade Advisor",short:"Trade Advisor",glyph:"◆",accent:"#b48cff",group:"System",tagline:"a reviewer that can see the page you are on",summary:"The Advisor is chart-grounded chat: it receives the current symbol, timeframe, price, bars and indicators, can search the web when asked, and can review any analysis window it is opened in. Voice and attachments are optional.",why:"The fastest way to catch a bad idea is to explain it to something that will ask for evidence. Used well, the Advisor is a sceptical reviewer; used badly, it is a machine for agreeing with you. The controls in this chapter are what separate the two.",quick:["Chart context is automatic","Analyze adds web search","Voice + attachments","Panel reviews in every lab"],scene:{kind:"advisor",focus:"messages",caption:"The advisor panel: chart context, conversation, analysis tools and the input row."},sections:[g("What it can see",{kicker:"Anatomy",callouts:[{n:1,title:"Chart context",text:"Symbol, timeframe, last price and bar count are injected automatically. You do not need to press Analyze before asking a chart question."},{n:2,title:"Conversation",text:"Your messages, the agent’s replies, thinking details where the model exposes them, and error messages that say what failed."},{n:3,title:"Tools",text:"Analyze runs a deep pass with web search and chart data; Voice toggles speech; Free keeps listening for the wake word; Clear resets the thread."},{n:4,title:"Input and attachments",text:"Type, drop a file, or speak. Attachments are described to the model; they are not silently executed."},{n:5,title:"Page context",text:"When opened from an analysis window, the agent receives that window’s own context and can review its numbers and charts."}]}),g("The controls",{table:{head:["Control","What it does","When to use it"],rows:[["Analyze","Fetches web results for the symbol, combines them with chart data, and writes a structured read","You want a full second opinion before a decision."],["Voice","Push-to-talk speech to text, with trading vocabulary bias","Your hands are on the chart."],["♾ Free","Continuous listening; say “Advisor” before each question","You are working through a checklist hands-free."],["Clear","Empties the conversation","You are changing subject and do not want old context to bias the answer."],["👁 Review","In a lab window: asks the agent to review that panel and the live chart","The numbers or charts need a second pair of eyes."]]}}),g("Asking questions that produce evidence",{kicker:"Practice",bullets:["Ask for falsification: “What would make this setup invalid?” produces more useful answers than “Is this a good trade?”","Name the window and the numbers: “The optimizer’s top row has 14 trades. Is that enough to rank it first?”","Ask it to separate observation from inference: “Which of those statements come from the chart, and which are your assumptions?”","When it cites news, ask for the source and the timestamp. If it cannot reach the web, it should say so rather than invent one.","Use Clear between unrelated questions. A long thread makes every answer a comment on the previous answer."],hints:["The advisor is most valuable as a reviewer of your reasoning, not as a generator of entries. Make it argue with you."]}),g("Voice, attachments and panel reviews",{bullets:["Voice needs microphone permission and either a configured transcription path or the local backend. The panel says which path it is using.","The wake word is “Advisor”. Free mode listens in the background; it does not send audio to a model until the wake word is heard.","Attachments travel with the message and are described in the prompt. Large images or documents may be truncated; the reply says what it could see.","Every analysis window has its own pinned agent chat. Auto-accept governs whether proposed edits are applied without confirmation; Prefer 3D controls whether review charts are rendered in 3D.","The advisor cannot place orders. It can explain a ticket, but the Trading panel remains the only execution path."],note:{kind:"warn",title:"Keys and privacy",text:"Provider keys stay on your backend, encrypted at rest. A hosted model receives the prompt and chart context you send; a local model keeps it on this machine. The panel does not silently switch between the two."}})],cta:{label:"Show me the Advisor",windowId:"advisor"},related:["settings","performance","news","editor"]},{id:"saving",title:"Saving & Model Management",short:"Saving & models",glyph:"⌸",accent:"#ffd43b",group:"System",tagline:"what persists, where, and how to keep it",summary:"The terminal persists more than people expect: scripts, primary settings, execution layers, saved regime models, ML registries, run records, layouts and preferences. Different things live in different places, and some of them are exportable.",why:"Losing a tuned model is expensive; trusting a result you cannot reproduce is worse. Knowing which store owns which object is the difference between a library you can back up and a pile of settings you hope survives.",quick:["Scripts + layout in localStorage","Models + keys on the backend","Runs export with manifests","Deleting is explicit"],scene:{kind:"analysis",focus:"models",caption:"The registry view: primary settings, saved models, run records, manifests and exports."},sections:[g("What persists where",{lead:"A simple map of the stores. When in doubt, export the object you care about.",table:{head:["Object","Store","Survives reload?","How to keep it"],rows:[["Script + inputs + overrides","Browser localStorage, synced to the local backend library when available","Yes, on this device","Library sync / export the model"],["Primary settings + execution layer","Browser localStorage per engine","Yes","Save as primary settings; export the run"],["Saved regime models","Browser localStorage registry","Yes","Export model / Export library"],["ML models and RL policies","Backend model store","Yes, while the backend exists","Export record; keep the manifest"],["Run records and manifests","Browser storage for summaries; exported files for detail","Summary yes; file only if exported","Export run / report"],["Provider keys","Backend, encrypted at rest","Yes","Do not copy settings.json without .vault_key"],["Window layout, bounds, read progress","LocalStorage","Yes","Not worth backing up; reset by clearing site data"]]}}),g("Primary settings and the execution layer",{steps:[{title:"Tune in the editor",text:"Change inputs until the model does what you mean. The badge tells you the form is a variant, not the saved baseline."},{title:"Save as primary settings",text:"This writes the inputs and the execution layer together. Every window that loads the engine will preload them."},{title:"Check what travels",text:"Costs, sizing, stop/target mode and direction are part of execution. If you change them later, re-run the replay — the strategy has changed."},{title:"Record the run",text:"Run a backtest or sweep after saving. The run record captures the settings that were actually used, which is what makes the number reproducible."}],note:{kind:"info",title:"Saving a model is not training it",text:"Saving writes a definition. Regime models still need Train & evaluate and a holdout; ML models still need training; OakGuard still needs a verdict. A definition with no evidence is a draft."}}),g("Saved models, run records and manifests",{bullets:["Regime Lab models are real detectors: once saved they appear in the chart’s cloud picker, the live regime gate, Backtest and Optimizer. Nothing is enabled automatically.",'ML models and policies are addressed by id. A script that calls ml.predict("…") is only portable if that id exists on the machine running it.',"A backtest manifest hashes the script, execution settings and bar provenance. Verify recomputes the hash and tells you whether the result still corresponds to what is on screen.","Run records are summaries: settings, execution and headline metrics. The manifest and trade log are in the exported record.","Exports are the only durable copy outside the app. If a result matters, export it the day you produce it."]}),g("Deleting and backing up",{kicker:"Care",steps:[{title:"Delete the model, not the evidence",text:"Removing a model from the library does not delete exported runs or reports. Keep the evidence if the result informed a decision."},{title:"Use the registry’s delete control",text:"Model rows have an explicit ✕. It is intentionally a separate action from selecting or loading."},{title:"Export before clearing site data",text:"Clearing browser storage removes scripts, settings, layouts and summaries. Backend models and keys survive, but the link between them and your local configuration does not."},{title:"Back up settings.json with its vault key",text:"Provider keys are encrypted in settings.json using a separate local vault key. Copying settings.json alone produces a file that cannot decrypt its secrets."}],hints:["Once a month, export your best models and one representative run. A backup you have never restored is a hope, not a backup.","If you work across two machines, use the library sync path rather than copying localStorage by hand; the sync is designed to converge without overwriting newer edits."]})],cta:{label:"Show me the editor & library",windowId:"editor"},related:["settings","backtest","regime","ml"]},{id:"hotkeys",title:"Keyboard & Flow",short:"Hotkeys",glyph:"⌨",accent:"#7ce8ff",group:"System",tagline:"numpad tools, guarded paper orders, one master switch",summary:"Chart tools live on the numpad; paper orders require Alt+Shift combinations; Delete/Esc manage selection. Every binding comes from one registry, and Settings → Utilities can disable all of them.",why:"A charting workflow is mostly hands. The key map is designed so a stray key cannot place an order and a drawing tool is always one press away — and so the display in Settings can never drift from what the runtime does.",quick:["Numpad 0–9 tools","Alt+Shift for orders","NumLock required","One toggle disables all"],scene:{kind:"keys",focus:"chart",caption:"The key map. The numpad cluster is the chart tool palette; orders need a deliberate modifier chord."},sections:[g("How the bindings work",{lead:"The registry is the single source of truth: Settings displays it, the runtime dispatches it, and a verification test checks that the two agree.",callouts:[{n:1,title:"Chart & tools",text:"Numpad 0–3 handle view and major tools; 4–9 select drawings; + / - * . / edit and clear."},{n:2,title:"Drawing keys",text:"Each drawing tool has a numpad key and a matching rail button. Picking a tool does not change the view or the model."},{n:3,title:"Paper orders",text:"Alt+Shift+B / S / X. The modifier chord is required so a single key can never send an order. They always use the paper broker."},{n:4,title:"Master toggle",text:"Keyboard shortcuts in Settings → Utilities turns every binding off at once. Mouse and menus keep working."}]}),g("The map",{table:{head:["Key","Action","Notes"],rows:[["Numpad 0","Toggle 3D mode","Same data, different view."],["Numpad 1","Volume Profile & Bars panel","Opens the profile settings, not just the overlay."],["Numpad 2","OakScript editor","Toggle the editor window."],["Numpad 3","Frame all","Resets zoom and pan."],["Numpad 4 / 5 / 6","Trend / horizontal / ray","Drawing tools."],["Numpad 7 / 8 / 9","Rectangle / Fib / channel","Two-point tools."],["Numpad +","Text label","Click to place."],["Numpad -","Undo last drawing","Per symbol."],["Numpad *","Clear all drawings","Asks for nothing; use deliberately."],["Numpad .","Cursor / deselect","Esc closes menus; use Numpad . to deselect a drawing."],["Numpad /","Eraser","Click a drawing to remove it."],["Delete","Delete selected drawing","Only when a drawing is selected."],["Alt+Shift+B / S / X","Paper buy / sell / close all","Quantity comes from the Trading panel."]]},note:{kind:"warn",title:"NumLock",text:"Numpad bindings do not work when NumLock is off. If the keys do nothing, that is the first thing to check."}}),g("When a key does nothing",{steps:[{title:"Check the master toggle",text:"Settings → Utilities → Keyboard shortcuts. If it is off, no chart or trading shortcut is dispatched."},{title:"Check focus",text:"A text field, the editor textarea or the advisor input swallows keys. Click the chart first."},{title:"Check NumLock",text:"The numpad cluster is the tool palette; without NumLock the operating system reports different key codes."},{title:"Check the browser",text:"Some window managers reserve numpad or Alt combinations. Test in a plain browser tab before assuming the app is at fault."}],hints:["If you use a laptop without a numpad, open the Control Deck and use the same tools by mouse. Nothing in the workflow depends on the keyboard."]})],cta:{label:"Open Settings → Utilities",windowId:"settings",panel:"utilities"},related:["chart","trading","settings"]},{id:"troubleshooting",title:"When Something Looks Wrong",short:"Troubleshooting",glyph:"⚑",accent:"#ffb84d",group:"System",tagline:"walk the evidence chain before changing anything",summary:"Most failures are one of five things: the feed, the bars, the script, the execution layer or the environment. Diagnose in that order and you will fix the cause instead of the symptom.",why:"Randomly toggling settings until a chart looks right is how a research session turns into a data-integrity incident. The chain is short; the check is inexpensive; the alternative is a conclusion built on a broken input.",quick:["Feed → bars → script → engine → environment","Read the status bar first","Label synthetic honestly"],scene:{kind:"flow",focus:"s1",labels:["FEED","BARS","SCRIPT","ENGINE","ENVIRONMENT"],caption:"The diagnostic order. Stop at the first stage that disagrees with what you expect."},sections:[g("Diagnose in order",{kicker:"Method",steps:[{title:"Read the status bar",text:"Symbol, provider, bar type, timeframe and auto-refresh state are printed on the chart. Confirm you are looking at what you think you are looking at."},{title:"Check the bars",text:"Is the feed live, synthetic, or still forming the newest bar? A transformed bar type changes OHLC; a backtest deliberately uses raw bars."},{title:"Check the script",text:"Run it in the editor and read the diagnostics. A dead signal or a NaN path explains an empty plot better than a settings change."},{title:"Check the execution layer",text:"Costs, sizing, stop/target mode and direction decide whether a valid signal becomes a trade. A 0-trade result is often a direction or bracket mismatch."},{title:"Check the environment",text:"Is the backend reachable? Is the ML server running? Does the provider key test as Connected? The window usually says which dependency is missing."}]}),g("Symptom → first move",{table:{head:["Symptom","First check","Then"],rows:[["Chart is flat or empty","Status bar provider and symbol","Try a different symbol/timeframe; check auto-refresh"],["Data says synthetic","Data Providers → feed source","Configure a key and Test it; synthetic is a labelled fallback"],["Editor prints no plot","Diagnostics","Inputs, NaN path, dead signal, plot pane"],["Backtest has 0 trades","Direction, entry/exit labels, bracket","Signal source, warmup bars, split"],["Optimizer is slow","Combination count","Fewer inputs or wider step sizes; stop and rerun"],["ML training is disabled","Backend/device line","Start the Python backend; check the capabilities tooltip"],["Advisor replies offline","Provider key + model role","Test the key; check the model name for that provider"],["Alert never fires","Alert history and condition","Whether the script runs, the condition can be true, and the loaded timeframe"],["A window disappeared","Control Deck → WINDOWS","Restore from the dock if minimized"],["Settings did not save","Backend reachability","Save again with the backend running; keys are separate"],["App feels heavy","Control Deck → render mode","Lower quality; close unused 3D windows"]]}}),g("Offline, judge and demo modes",{bullets:["A backend-free build still runs the chart, volume profile and sessions, Regime Lab, Scene Editor, drawings, paper trading, the guide and the recorded OakGuard replay. The hosted demo shows AI replies, web-search results and the ML Labs registry as labelled recorded examples; voice, live feeds, model keys and ML training need the local backend.","The installed app runs the same surfaces on live market data and your provider API keys, with live broker connections in the mobile app. The demo never silently imitates a live answer: every synthetic or recorded result says so on its face.","The Synthetic Information Lab is deliberately standalone: it works with no backend and labels its bars simulated on every surface, including the report.","Judge mode replaces the backend with immediate failures so the console stays clean. Windows that need a model say so instead of hanging.","If a live AI call fails, the answer is not “the app is broken”; read the error. It usually names the missing key, the unreachable server or the model that does not match the provider."]}),g("What to include in a bug report",{hints:["The exact symbol, timeframe, bar type and data provider shown in the status bar.","The window, the engine or model id, and the action that produced the wrong result.","Whether the model was saved as primary settings, and whether the run was in-sample or out-of-sample.","The manifest hash for a backtest or optimizer result — it identifies the exact script, settings and bars.","The browser console error and the backend console if a provider or ML call failed."],note:{kind:"tip",title:"Reproduce on purpose",text:"If reloading fixes it, write down what changed before the reload. Intermittent bugs usually have a state trigger — a symbol switch, a modal left open, a background refresh."}})],related:["chart","editor","backtest","settings"]}],se=760,ne=330,ae="rgba(230,242,255,.92)",v="rgba(178,204,235,.58)",w="rgba(150,180,215,.3)",aa="rgba(124,232,255,.16)",T="#2dffb3",A="#7ce8ff",$="#b48cff",I="#ffd43b",D="#ff6b8b",n="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",H="Inter, Segoe UI, system-ui, sans-serif",Qe=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function wt(e){let a=e>>>0;return()=>{a=a+1831565813>>>0;let t=a;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function i(e,a,t,o=9,r=v,s="start",l=600,d=n,h=.6,c=1){return`<text x="${e}" y="${a}" font-family="${d}" font-size="${o}" font-weight="${l}" fill="${r}" text-anchor="${s}" letter-spacing="${h}" opacity="${c}">${Qe(t)}</text>`}function p(e,a,t,o,r="rgba(10,14,27,.9)",s=aa,l=6,d=1,h=""){return`<rect x="${e}" y="${a}" width="${t}" height="${o}" rx="${l}" fill="${r}" stroke="${s}" stroke-width="${d}" ${h}/>`}function U(e,a,t,o,r,s,l="◆"){const d=e.accent;e.body.push(`<rect x="${a}" y="${t}" width="${o}" height="${r}" rx="11" fill="url(#${e.uid}-surface)" stroke="${d}33" stroke-width="1.2"/>`),e.body.push(`<rect x="${a}" y="${t}" width="${o}" height="30" rx="11" fill="${d}0f"/>`),e.body.push(`<rect x="${a}" y="${t+20}" width="${o}" height="10" fill="${d}0f"/>`),e.body.push(`<line x1="${a}" y1="${t+30}" x2="${a+o}" y2="${t+30}" stroke="${d}26"/>`),e.body.push(p(a+9,t+7,16,16,`${d}22`,`${d}55`,4)),e.body.push(i(a+17,t+19,l,9,d,"middle",700,H)),e.body.push(i(a+32,t+19,s,9,d,"start",700,n,1.5));for(let h=0;h<3;h++)e.body.push(p(a+o-22-h*17,t+9,12,12,"rgba(8,11,22,.6)","rgba(255,255,255,.12)",3))}function vt(e,a,t,o,r){const l=(o-5*(r.length-1))/r.length;r.forEach(([d,h,c],u)=>{const b=a+u*(l+5);e.body.push(p(b,t,l,30,"rgba(13,19,36,.82)","rgba(124,232,255,.11)",5)),e.body.push(`<rect x="${b}" y="${t+4}" width="2" height="22" fill="${c}" opacity=".8"/>`),e.body.push(i(b+7,t+11,d.toUpperCase(),6.6,w,"start",700,n,.8)),e.body.push(i(b+7,t+24,h,10.5,c,"start",700,n,.2))})}function de(e,a,t,o,r,s,l={}){const d=o/s;let h=.46;const c=["rgba(45,255,179,.82)","rgba(45,255,179,.62)"];for(let u=0;u<s;u++){const b=h,m=(e.rnd()-.48)*.085,f=Math.max(.12,Math.min(.88,b+m)),y=Math.min(.97,Math.max(b,f)+e.rnd()*.045),x=Math.max(.03,Math.min(b,f)-e.rnd()*.045),E=a+u*d+d/2,C=f>=b?c[u%2]:"rgba(255,107,139,.85)",P=t+r-y*r,M=t+r-x*r,W=t+r-b*r,V=t+r-f*r;e.body.push(`<line x1="${E}" y1="${P}" x2="${E}" y2="${M}" stroke="${C}" stroke-width="1"/>`);const X=Math.max(1.6,Math.abs(V-W));e.body.push(`<rect x="${(E-d*.32).toFixed(1)}" y="${Math.min(W,V).toFixed(1)}" width="${(d*.64).toFixed(1)}" height="${X.toFixed(1)}" fill="${C}" rx=".6"/>`),h=f}if(l.markers)for(let u=9;u<s;u+=13){const b=a+u*d+d/2,m=t+r*(.34+u%3*.12);e.body.push(`<path d="M${b-4} ${m-5} L${b+4} ${m-5} L${b} ${m+2} Z" fill="${T}" opacity=".92"/>`)}if(l.ribbon){const u=[T,T,A,A,D,T,A,T,D,T,T,A],b=o/u.length;u.forEach((m,f)=>{e.body.push(`<rect x="${a+f*b}" y="${t+r+4}" width="${b+.4}" height="4" fill="${m}" opacity=".75"/>`)})}}function Ne(e,a,t,o,r,s=!0,l=T,d=!0){const c=[];let u=s?.28:.68;for(let m=0;m<44;m++)u=Math.max(.08,Math.min(.92,u+(e.rnd()-(s?.42:.52))*.13)),c.push([a+m/43*o,t+r-u*r]);const b=c.map((m,f)=>`${f?"L":"M"}${m[0].toFixed(1)} ${m[1].toFixed(1)}`).join(" ");d&&e.body.push(`<path d="${b} L${a+o} ${t+r} L${a} ${t+r} Z" fill="url(#${e.uid}-area)" opacity=".55"/>`),e.body.push(`<path d="${b}" fill="none" stroke="${l}" stroke-width="1.6" stroke-linejoin="round" class="gd-line"/>`)}function j(e,a,t,o,r,s,l){r&&e.body.push(i(a,t+3,r.toUpperCase(),6.6,w,"start",700,n,.7)),e.body.push(p(a,t+8,o,3,"rgba(124,232,255,.12)","none",2)),e.body.push(p(a,t+8,o*s,3,l,"none",2)),e.body.push(`<circle cx="${a+o*s}" cy="${t+9.5}" r="4" fill="${l}" stroke="#05080f" stroke-width="1.4"/>`)}function B(e,a,t,o,r,s,l=16){e.body.push(p(a,t,o,l,`${s}14`,`${s}55`,4)),e.body.push(i(a+o/2,t+l/2+3,r,6.6,s,"middle",700,n,.7))}function ra(e){const a=e.accent;e.body.push(p(18,10,724,300,"rgba(6,9,18,.55)","rgba(124,232,255,.09)",12)),e.body.push(p(26,18,708,22,"rgba(10,15,29,.9)","rgba(124,232,255,.12)",6)),e.body.push(i(36,33,"DAFE",10,a,"start",800,n,2)),e.body.push(i(92,32,"SPY  ·  1H  ·  LAST 631.42",7.4,v,"start",600,n,.8)),e.body.push(`<circle cx="686" cy="29" r="3" fill="${T}"/>`),e.body.push(i(694,32,"MARKET OPEN",6.4,T,"start",700,n,.8)),e.body.push(p(84,48,560,196,"rgba(5,8,17,.8)","rgba(124,232,255,.1)",7));for(let o=1;o<6;o++)e.body.push(`<line x1="84" y1="${48+196/6*o}" x2="644" y2="${48+196/6*o}" stroke="rgba(124,232,255,.05)"/>`);for(let o=1;o<9;o++)e.body.push(`<line x1="${84+560/9*o}" y1="48" x2="${84+560/9*o}" y2="244" stroke="rgba(124,232,255,.045)"/>`);de(e,96,62,500,158,40,{markers:!0,ribbon:!0}),e.body.push(i(96,56,"PRICE  ·  REGIME  ·  SIGNALS",6.4,w,"start",700,n,1.1)),e.body.push(p(22,48,50,196,"rgba(10,14,28,.86)","rgba(180,140,255,.16)",7)),["⌖","╱","―","▭","𝆑","∥","T"].forEach((o,r)=>{const s=56+r*26;e.body.push(p(30,s,34,21,r===2?`${a}18`:"rgba(8,11,22,.7)",r===2?`${a}55`:"rgba(255,255,255,.07)",4)),e.body.push(i(47,s+14,o,8,r===2?a:v,"middle",600,H))}),e.body.push(p(656,48,84,84,"rgba(10,14,28,.92)","rgba(0,204,255,.22)",6)),e.body.push(i(665,60,"TRADING",6.2,A,"start",800,n,1)),e.body.push(p(664,68,68,26,"rgba(255,107,139,.16)","rgba(255,107,139,.45)",4)),e.body.push(i(698,84,"SELL",7,D,"middle",800,n,1)),e.body.push(p(664,98,68,26,"rgba(0,204,255,.14)","rgba(0,204,255,.45)",4)),e.body.push(i(698,114,"BUY",7,A,"middle",800,n,1)),e.body.push(p(656,142,84,100,"rgba(10,14,28,.92)","rgba(0,204,255,.2)",6)),e.body.push(i(665,154,"NEWS",6.2,A,"start",800,n,1));for(let o=0;o<4;o++)e.body.push(p(664,160+o*19,68,14,"rgba(255,255,255,.025)","rgba(255,255,255,.05)",3)),e.body.push(`<rect x="668" y="${164+o*19}" width="${22+o*9}" height="2.4" fill="rgba(220,238,255,.5)" rx="1"/>`);e.body.push(p(150,266,460,34,"rgba(12,16,32,.96)","rgba(124,232,255,.24)",8)),e.body.push(i(164,280,"DAFE",7,T,"start",900,n,1.6)),["SPY","1H","Candles","▤ Control Deck","⚙"].forEach((o,r)=>{const s=200+r*78;e.body.push(p(s,273,r===3?84:66,20,r===3?`${a}14`:"rgba(8,11,22,.6)",r===3?`${a}45`:"rgba(255,255,255,.08)",4)),e.body.push(i(s+(r===3?42:33),286,o,6.4,r===3?a:v,"middle",600,H,.2))}),e.body.push(`<circle cx="704" cy="288" r="18" fill="${$}22" stroke="${$}88" stroke-width="1.2"/>`),e.body.push(`<circle cx="704" cy="288" r="12" fill="${$}33"/>`),e.body.push(i(704,292,"◆",10,"#efe8ff","middle",700,H)),e.zones.push({key:"chart",label:"Chart surface",x:84,y:48,w:560,h:196},{key:"rail",label:"Drawing rail",x:22,y:48,w:50,h:196},{key:"trading",label:"Trading panel",x:656,y:48,w:84,h:84},{key:"news",label:"News & events",x:656,y:142,w:84,h:100},{key:"deck",label:"Control Deck",x:150,y:266,w:460,h:34},{key:"advisor",label:"Advisor",x:684,y:268,w:40,h:40})}function oa(e){const a=e.accent;e.body.push(p(24,20,712,290,"rgba(6,9,18,.6)","rgba(124,232,255,.08)",10)),e.body.push(i(38,38,"READING THE SURFACE",7.4,a,"start",800,n,1.4)),e.body.push(i(726,38,"2D · CANDLES · 1H",6.4,w,"end",600,n,.8)),e.body.push(p(36,48,566,214,"rgba(5,8,17,.82)","rgba(124,232,255,.10)",7));for(let r=1;r<6;r++)e.body.push(`<line x1="36" y1="${48+214/6*r}" x2="602" y2="${48+214/6*r}" stroke="rgba(124,232,255,.055)"/>`);de(e,48,58,480,176,38,{markers:!0});const t=[[T,.34],[A,.22],[D,.12],[T,.32]];let o=48;for(const[r,s]of t){const l=480*s;e.body.push(`<rect x="${o}" y="238" width="${l}" height="7" fill="${r}" opacity=".72"/>`),o+=l}e.body.push(i(50,233,"REGIME",6,w,"start",700,n,1)),e.body.push(`<line x1="330" y1="48" x2="330" y2="253" stroke="${A}55" stroke-dasharray="3 4"/>`),e.body.push(`<line x1="36" y1="132" x2="590" y2="132" stroke="${A}33" stroke-dasharray="3 4"/>`),e.body.push(`<circle cx="330" cy="132" r="3" fill="${A}"/>`),e.body.push(p(344,96,104,46,"rgba(6,10,22,.94)","rgba(124,232,255,.25)",5)),e.body.push(i(352,108,"O 628.10  H 633.44",6.2,v,"start",600,n,.4)),e.body.push(i(352,118,"L 626.80  C 631.42",6.2,v,"start",600,n,.4)),e.body.push(i(352,130,"+1.24 (+0.20%)",6.6,T,"start",700,n,.4)),e.body.push(i(352,139,"VOL 1.8M · RVOL 1.3",5.8,w,"start",600,n,.4)),e.body.push(p(610,48,84,214,"rgba(8,12,23,.86)","rgba(180,140,255,.16)",6)),e.body.push(i(652,44,"VOLUME PROFILE",5.6,$,"middle",800,n,.8));for(let r=0;r<15;r++){const s=10+Math.abs(Math.sin(r*.7))*52,l=56+r*13,d=r>=4&&r<=10;e.body.push(`<rect x="${692-s}" y="${l}" width="${s}" height="8" fill="${d?$:A}" opacity="${d?.5:.22}" rx="1.5"/>`)}e.body.push(`<line x1="614" y1="151" x2="690" y2="151" stroke="${I}" stroke-width="1.2" stroke-dasharray="4 3"/>`),e.body.push(i(616,270,"POC",5.8,I,"start",800,n,.8));for(let r=0;r<5;r++)e.body.push(i(706,64+r*46,(636-r*3.2).toFixed(1),6.4,w,"start",600,n,.3)),e.body.push(`<line x1="600" y1="${60+r*46}" x2="604" y2="${60+r*46}" stroke="rgba(255,255,255,.18)"/>`);e.body.push(p(36,276,688,22,"rgba(8,12,23,.9)","rgba(124,232,255,.16)",5)),e.body.push(`<circle cx="46" cy="287" r="2.6" fill="${T}"/>`),e.body.push(i(54,290,"DAFE · SPY · 1H · CANDLES · AUTO",5.8,v,"start",600,n,.4)),e.body.push(i(716,290,"feed named here",5.4,w,"end",600,n,.4)),e.zones.push({key:"price",label:"Price action",x:36,y:48,w:566,h:186},{key:"regime",label:"Regime ribbon",x:36,y:232,w:566,h:18},{key:"signals",label:"Signal markers",x:250,y:100,w:160,h:66},{key:"vp",label:"Volume Profile & Bars",x:610,y:48,w:84,h:214},{key:"status",label:"Status bar",x:36,y:274,w:688,h:26})}function ia(e){const a=e.accent;U(e,176,16,408,298,"CONTROL DECK","▤"),[["VIEW",["3D","Frame","Reset"],56],["VOLUME PROFILE",["VP 3D"],96],["SIGNALS & MODELS",["Editor","Backtest","Optimize","ML","Regime","Synthetic","Performance","Alerts"],136],["DATA",["Auto refresh"],200],["PERFORMANCE",["Auto"],228],["APPEARANCE",["Visuals"],256],["WINDOWS",["Trading ●","News ○","Editor ●"],284]].forEach(([o,r,s])=>{e.body.push(i(192,s+9,o,6.4,a,"start",800,n,1.1)),e.body.push(`<line x1="192" y1="${s+14}" x2="568" y2="${s+14}" stroke="rgba(124,232,255,.08)"/>`);let l=192;const d=s+18;for(const h of r){const c=Math.max(38,h.length*4.6+12);if(l+c>566)break;e.body.push(p(l,d,c,15,"rgba(8,11,22,.7)","rgba(124,232,255,.18)",4)),e.body.push(i(l+c/2,d+10.4,h,6.1,h.includes("●")?T:v,"middle",600,n,.4)),l+=c+5}}),e.zones.push({key:"view",label:"View controls",x:186,y:56,w:388,h:36},{key:"signals",label:"Signals & models",x:186,y:136,w:388,h:36},{key:"data",label:"Data",x:186,y:200,w:388,h:28},{key:"performance",label:"Performance",x:186,y:228,w:388,h:28},{key:"appearance",label:"Appearance",x:186,y:256,w:388,h:28},{key:"windows",label:"Windows registry",x:186,y:284,w:388,h:28})}function sa(e){e.accent,U(e,210,14,340,300,"TRADING","⇅"),e.body.push(p(430,23,46,13,"rgba(0,204,255,.14)","rgba(0,204,255,.45)",6)),e.body.push(i(453,32,"MANUAL",5.8,A,"middle",800,n,.6)),e.body.push(`<circle cx="500" cy="29" r="7.5" fill="url(#${e.uid}-gold)"/>`),e.body.push(i(500,32,"i",9,"#3a2600","middle",700,"Georgia, serif")),e.body.push(p(226,54,308,24,"rgba(0,0,0,.22)","rgba(0,204,255,.1)",5)),e.body.push(i(238,65,"SPREAD",5.8,w,"start",700,n,.8)),e.body.push(i(238,74,"0.02",7,v,"start",700,n,.2)),e.body.push(i(520,69,"SPY 631.42 · PAPER",6,v,"end",600,n,.4)),e.body.push(p(226,84,150,52,"rgba(255,107,139,.12)","rgba(255,107,139,.5)",6)),e.body.push(i(301,104,"631.40",12,D,"middle",800,n,.2)),e.body.push(i(301,122,"SELL",6.6,D,"middle",800,n,1.4)),e.body.push(p(384,84,150,52,"rgba(0,204,255,.12)","rgba(0,204,255,.5)",6)),e.body.push(i(459,104,"631.42",12,A,"middle",800,n,.2)),e.body.push(i(459,122,"BUY",6.6,A,"middle",800,n,1.4)),e.body.push(p(226,144,308,22,"rgba(0,0,0,.18)","rgba(0,204,255,.12)",5)),e.body.push(i(238,158,"QTY",6.2,w,"start",700,n,.8)),e.body.push(i(300,158,"1",8,ae,"middle",700,n,.2)),e.body.push(i(524,158,"shares",6.2,w,"end",600,n,.4)),e.body.push(i(226,180,"ORDER",6.2,w,"start",800,n,1)),e.body.push(p(226,185,308,20,"rgba(8,11,22,.7)","rgba(0,204,255,.14)",4)),e.body.push(i(236,198,"Market",6.4,v,"start",600,H,0)),e.body.push(i(524,198,"▾",6.4,w,"end",600,H,0)),e.body.push(i(226,222,"WORKING ORDERS",6.2,w,"start",800,n,1)),e.body.push(p(226,228,308,20,"rgba(8,11,22,.55)","rgba(255,255,255,.06)",4)),e.body.push(i(236,241,"Limit · 1 @ 628.00",6.2,v,"start",600,n,.3)),e.body.push(i(520,241,"cancel",5.8,D,"end",700,n,.3)),e.body.push(i(226,262,"POSITIONS",6.2,w,"start",800,n,1)),e.body.push(p(226,268,308,20,"rgba(8,11,22,.55)","rgba(255,255,255,.06)",4)),e.body.push(i(236,281,"SPY  +2  ·  unrealized +18.40",6.2,T,"start",600,n,.3)),e.zones.push({key:"header",label:"Header & window controls",x:210,y:14,w:340,h:30},{key:"mode",label:"Manual / Model mode",x:430,y:20,w:52,h:18},{key:"ticket",label:"Buy / Sell ticket",x:226,y:84,w:308,h:52},{key:"quantity",label:"Quantity & order type",x:226,y:144,w:308,h:62},{key:"orders",label:"Orders & positions",x:226,y:214,w:308,h:76},{key:"info",label:"Info button",x:490,y:19,w:20,h:20})}function na(e){const a=e.accent;U(e,60,14,640,300,"MODEL & RUN REGISTRY","▦");const t=["PRIMARY SETTINGS","SAVED MODELS","RUN RECORDS","MANIFESTS"];let o=76;t.forEach((r,s)=>{const l=r.length*4.4+14;e.body.push(p(o,54,l,17,s===0?`${a}1c`:"rgba(8,11,22,.55)",s===0?`${a}66`:"rgba(255,255,255,.07)",8)),e.body.push(i(o+l/2,65,r,5.8,s===0?a:v,"middle",700,n,.6)),o+=l+5}),e.body.push(p(76,82,280,138,"rgba(10,16,32,.86)","rgba(45,255,179,.18)",7)),e.body.push(i(88,96,"PRIMARY SETTINGS",6.4,T,"start",800,n,1)),e.body.push(i(344,96,"★ LOADED",5.8,T,"end",800,n,.7)),["ATR length 14","Risk 1.0%","Direction Both","Costs: commission 0.005"].forEach((r,s)=>{e.body.push(p(88,104+s*24,256,19,"rgba(8,11,22,.5)","rgba(255,255,255,.05)",4)),e.body.push(i(96,117+s*24,r,6.2,v,"start",600,n,.3)),e.body.push(i(336,117+s*24,"edit",5.6,w,"end",600,n,.3))}),e.body.push(p(370,82,314,138,"rgba(10,16,32,.86)","rgba(180,140,255,.2)",7)),e.body.push(i(382,96,"SAVED MODELS",6.4,$,"start",800,n,1)),["Stochastic Helix","Regime · HMM 4-state","ML · GBM direction"].forEach((r,s)=>{const l=104+s*28;e.body.push(p(382,l,290,23,"rgba(8,11,22,.5)","rgba(255,255,255,.05)",4)),e.body.push(i(390,l+10,r,6.2,ae,"start",600,n,.2)),e.body.push(i(390,l+18,s===1?"lab detector · 4 states":s===2?"backend model · 82% held-out":"script · 3 inputs",5.5,w,"start",500,n,.2)),e.body.push(i(664,l+14,"✕",6.4,D,"end",700,H,0))}),e.body.push(p(76,230,608,32,"rgba(8,12,24,.8)","rgba(124,232,255,.14)",6)),e.body.push(i(88,243,"MANIFEST",5.8,w,"start",800,n,1)),e.body.push(i(88,254,"sha 3f9c…a71e  ·  script + execution + bars",6.2,v,"start",600,n,.3)),e.body.push(p(510,237,54,18,"rgba(124,232,255,.08)","rgba(124,232,255,.35)",4)),e.body.push(i(537,249,"VERIFY",5.8,A,"middle",700,n,.5)),e.body.push(p(570,237,102,18,"rgba(180,140,255,.1)","rgba(180,140,255,.4)",4)),e.body.push(i(621,249,"EXPORT RUN",5.8,$,"middle",700,n,.5)),e.body.push(i(76,280,"Nothing is overwritten silently: saving a model is an explicit action, and every archived run keeps the settings it ran under.",5.8,w,"start",500,n,.2)),e.zones.push({key:"tabs",label:"Registry tabs",x:70,y:50,w:616,h:24},{key:"primary",label:"Primary settings",x:76,y:82,w:280,h:138},{key:"models",label:"Saved models",x:370,y:82,w:314,h:138},{key:"manifest",label:"Manifest & export",x:76,y:230,w:608,h:32},{key:"runs",label:"Run records",x:400,y:50,w:120,h:22})}function la(e){const a=e.accent;U(e,30,10,700,310,"OAKSCRIPT EDITOR","⌘"),e.body.push(p(46,52,320,200,"rgba(5,8,17,.9)","rgba(180,140,255,.16)",6)),[["// EMA cross with regime veto",w],['len = input.int("Length", 20, 2, 200)',$],["fast = ema(close, len)",A],["slow = ema(close, len * 2)",A],["bull = crossover(fast, slow)",T],['if bull && regime.is("Trending")',v],['  plot(fast, "Fast", "#2dffb3")',T],['  alertcondition(bull, "Cross")',I]].forEach(([o,r],s)=>{e.body.push(i(56,68+s*17,String(s+1).padStart(2,"0"),5.4,"rgba(150,180,215,.25)","start",500,n,.2)),e.body.push(i(72,68+s*17,o,6.1,r,"start",500,n,.1))}),e.body.push(`<rect x="70" y="145" width="196" height="11" fill="${a}12" rx="2"/>`),e.body.push(`<rect x="292" y="58" width="2" height="10" fill="${a}" class="gd-caret"/>`),e.body.push(p(46,258,320,26,"rgba(8,12,24,.8)","rgba(124,232,255,.12)",5)),B(e,52,263,46,"▶ RUN",T,16),B(e,102,263,50,"SAVE",A,16),B(e,156,263,58,"LIBRARY",$,16),B(e,218,263,50,"ALERTS",I,16),e.body.push(i(352,276,"⌘ Enter",5.6,w,"end",600,n,.4)),e.body.push(p(378,52,200,112,"rgba(5,8,17,.86)","rgba(45,255,179,.16)",6)),e.body.push(i(388,64,"CHART PREVIEW",5.6,T,"start",800,n,1)),Ne(e,388,72,180,76,!0,T,!0),e.body.push(`<circle cx="520" cy="96" r="3" fill="${T}"/>`),e.body.push(p(378,172,200,80,"rgba(8,12,24,.82)","rgba(124,232,255,.12)",6)),e.body.push(i(388,184,"INPUTS",5.6,A,"start",800,n,1)),j(e,388,194,176,"Length",.55,A),j(e,388,212,176,"Lookback",.36,$),j(e,388,230,176,"Risk %",.24,I),e.body.push(p(590,52,122,200,"rgba(8,12,24,.82)","rgba(124,232,255,.12)",6)),e.body.push(i(600,64,"DIAGNOSTICS",5.6,a,"start",800,n,1)),[["Type",T],["Look-ahead",T],["Dead signal",T],["NaN path",I],["Inputs",T]].forEach(([o,r],s)=>{const l=76+s*24;e.body.push(`<circle cx="602" cy="${l-3}" r="2.6" fill="${r}"/>`),e.body.push(i(610,l,o,5.9,v,"start",500,n,.2)),e.body.push(i(704,l,s===3?"check":"pass",5.4,s===3?I:T,"end",600,n,.2))}),e.body.push(p(600,202,102,38,"rgba(255,212,59,.06)","rgba(255,212,59,.24)",4)),e.body.push(i(606,214,"1 warning",5.8,I,"start",700,n,.3)),e.body.push(i(606,224,"NaN only on the",5.2,w,"start",500,n,.1)),e.body.push(i(606,232,"first 20 bars.",5.2,w,"start",500,n,.1)),e.body.push(p(378,258,334,26,"rgba(8,12,24,.8)","rgba(180,140,255,.14)",5)),e.body.push(i(388,275,"◆ Agent: explain the last run…",5.9,$,"start",500,n,.2)),e.body.push(i(700,275,"👁  🎤  →",6,w,"end",500,H,0)),e.zones.push({key:"code",label:"Script",x:46,y:52,w:320,h:200},{key:"run",label:"Run / save bar",x:46,y:258,w:320,h:26},{key:"chart",label:"Chart preview",x:378,y:52,w:200,h:112},{key:"inputs",label:"Inputs",x:378,y:172,w:200,h:80},{key:"diagnostics",label:"Diagnostics",x:590,y:52,w:122,h:200},{key:"agent",label:"Agent strip",x:378,y:258,w:334,h:26})}function da(e){U(e,40,16,258,294,"SCENE EDITOR","◎"),B(e,56,54,42,"UPPER",w),B(e,104,54,42,"LOWER",w),B(e,152,54,44,"BOTH",A),B(e,200,54,84,"CRUCIBLE",$),e.body.push(i(56,84,"LIGHT & ATMOSPHERE",5.6,w,"start",800,n,1)),j(e,56,92,224,"Background",.36,A),j(e,56,110,224,"Exposure",.58,A),j(e,56,128,224,"Bloom strength",.44,$),j(e,56,146,224,"Glow (emissive)",.62,$),e.body.push(i(56,172,"UPPER CHART",5.6,w,"start",800,n,1)),j(e,56,180,224,"Marker size",.5,T),j(e,56,198,224,"Fog density",.3,T),j(e,56,216,224,"Z spacing",.66,I),e.body.push(i(56,240,"LOWER DECK",5.6,w,"start",800,n,1)),j(e,56,248,224,"Layer spacing",.54,A),j(e,56,266,224,"Marker size",.4,A),e.body.push(i(56,288,"⌂ FRAME DECK",5.6,T,"start",700,n,.4)),e.body.push(i(160,288,"⌂ RESET CAMERA",5.6,A,"start",700,n,.4)),e.body.push(p(310,26,424,236,"rgba(4,7,16,.9)","rgba(111,214,255,.2)",8));for(let a=0;a<9;a++)e.body.push(`<line x1="${330+a*44}" y1="252" x2="${452+a*16}" y2="168" stroke="rgba(124,232,255,.08)"/>`);for(let a=0;a<6;a++)e.body.push(`<line x1="${330-a*14}" y1="${252-a*14}" x2="${726-a*26}" y2="${252-a*14}" stroke="rgba(124,232,255,.07)"/>`);for(let a=0;a<22;a++){const t=350+a*15,o=12+Math.abs(Math.sin(a*.55))*74,r=244-o;e.body.push(`<rect x="${t}" y="${r}" width="7" height="${o}" rx="1" fill="url(#${e.uid}-bar)" opacity=".9"/>`),e.body.push(`<rect x="${t+2}" y="${r}" width="2" height="${o}" fill="#fff" opacity=".18"/>`)}e.body.push(`<ellipse cx="510" cy="222" rx="150" ry="26" fill="${$}22" filter="url(#${e.uid}-blur)"/>`),e.body.push(i(322,44,"3D SCENE · LIVE PREVIEW",5.6,A,"start",800,n,1)),e.body.push(i(722,44,"BLOOM ON",5.4,T,"end",700,n,.7)),e.body.push(p(322,276,400,18,"rgba(8,12,24,.7)","rgba(124,232,255,.1)",4)),e.body.push(i(334,288,"Every change applies to the live chart immediately — nothing is baked.",5.8,w,"start",500,n,.2)),e.zones.push({key:"presets",label:"Presets",x:52,y:52,w:236,h:24},{key:"light",label:"Scene light",x:52,y:84,w:236,h:82},{key:"geometry",label:"Geometry",x:52,y:176,w:236,h:74},{key:"scene",label:"Live 3D preview",x:310,y:26,w:424,h:236},{key:"toggles",label:"Starfield / grid floor",x:52,y:242,w:236,h:52})}function ha(e){e.accent,U(e,30,10,700,310,"BACKTEST STUDIO","⏱"),e.body.push(p(46,48,668,28,"rgba(45,255,179,.05)","rgba(45,255,179,.18)",6)),e.body.push(i(58,66,"TIME MACHINE · BACKTEST",7.6,T,"start",800,n,1)),e.body.push(i(700,66,"IN-SAMPLE / OUT-OF-SAMPLE",5.8,w,"end",700,n,.9)),vt(e,46,82,668,[["NET P&L","+$12,480",T],["MAX DD","−6.4%",D],["SHARPE","1.18",A],["WIN RATE","47.2%",$],["TRADES","184",I]]),e.body.push(p(46,120,668,24,"rgba(8,12,24,.8)","rgba(124,232,255,.1)",5)),["SPY","1h","2,000 bars","split 70%","engine ↑","▶ RUN"].forEach((a,t)=>{const o=54+t*100;e.body.push(p(o,125,t===5?70:86,14,t===5?"rgba(45,255,179,.14)":"rgba(6,10,20,.7)",t===5?"rgba(45,255,179,.5)":"rgba(255,255,255,.07)",3)),e.body.push(i(o+(t===5?35:43),135,a,5.8,t===5?T:v,"middle",600,n,.4))}),e.body.push(p(46,152,668,108,"rgba(5,8,17,.85)","rgba(45,255,179,.14)",6)),e.body.push(i(56,165,"EQUITY · IN-SAMPLE / OUT-OF-SAMPLE",5.8,T,"start",800,n,1)),e.body.push(`<rect x="360" y="172" width="346" height="78" fill="${$}10"/>`),e.body.push(`<line x1="360" y1="172" x2="360" y2="250" stroke="${$}88" stroke-dasharray="4 4"/>`),e.body.push(i(354,168,"OOS",5.6,$,"end",800,n,.8)),Ne(e,58,174,644,74,!0,T,!0),e.body.push(i(58,250,"IS",5.6,T,"start",800,n,.8)),e.body.push(p(46,268,330,40,"rgba(8,12,24,.8)","rgba(124,232,255,.12)",5)),e.body.push(i(56,280,"COSTS & ACCOUNTING",5.6,A,"start",800,n,.9)),e.body.push(i(56,292,"commission 0.005/sh · slippage 1 tick · next-bar open",5.4,w,"start",500,n,.1)),e.body.push(i(56,302,"paper settings are inherited, so forward and replay compare",5.4,w,"start",500,n,.1)),e.body.push(p(384,268,330,40,"rgba(8,12,24,.8)","rgba(180,140,255,.16)",5)),e.body.push(i(394,280,"MANIFEST · sha 3f9c…a71e",5.6,$,"start",800,n,.9)),e.body.push(i(394,292,"script + execution + bar source + split",5.4,w,"start",500,n,.1)),B(e,626,280,40,"VERIFY",$,13),B(e,670,280,38,"REPORT",A,13),e.zones.push({key:"controls",label:"Run configuration",x:46,y:120,w:668,h:24},{key:"kpis",label:"Headline metrics",x:46,y:82,w:668,h:30},{key:"equity",label:"Equity curve",x:46,y:152,w:668,h:108},{key:"split",label:"OOS split",x:340,y:152,w:120,h:108},{key:"costs",label:"Costs & accounting",x:46,y:268,w:330,h:40},{key:"manifest",label:"Manifest & report",x:384,y:268,w:330,h:40})}function ca(e){e.accent,U(e,30,10,700,310,"OPTIMIZER LAB","🎯"),e.body.push(p(46,48,320,132,"rgba(5,8,17,.86)","rgba(180,140,255,.18)",6)),e.body.push(i(56,61,"SCORE LANDSCAPE",5.6,$,"start",800,n,1));for(let s=0;s<7;s++)e.body.push(`<line x1="${60+s*42}" y1="164" x2="${104+s*34}" y2="84" stroke="rgba(180,140,255,.14)"/>`),e.body.push(`<line x1="60" y1="${158-s*11}" x2="344" y2="${158-s*11}" stroke="rgba(180,140,255,.1)"/>`);const a="M60 150 L102 128 L146 140 L188 104 L228 116 L266 88 L304 108 L342 74";e.body.push(`<path d="${a}" fill="none" stroke="${$}" stroke-width="1.4" opacity=".8"/>`),e.body.push(`<path d="${a} L342 164 L60 164 Z" fill="${$}12"/>`),e.body.push(`<circle cx="266" cy="88" r="4" fill="${I}"/>`),e.body.push(i(276,86,"PEAK 0.02%",5.6,I,"start",800,n,.6)),e.body.push(p(384,48,330,132,"rgba(5,8,17,.86)","rgba(180,140,255,.14)",6)),e.body.push(i(394,61,"SCORE DISTRIBUTION",5.6,$,"start",800,n,1));for(let s=0;s<18;s++){const l=6+Math.abs(Math.sin(s*.4+.7))*84,d=398+s*17,h=s===13;e.body.push(`<rect x="${d}" y="${168-l}" width="11" height="${l}" rx="1.5" fill="${h?T:$}" opacity="${h?.85:.42}"/>`)}e.body.push('<line x1="396" y1="168" x2="708" y2="168" stroke="rgba(255,255,255,.12)"/>'),e.body.push(i(398,176,"−0.061",5.2,w,"start",500,n,.2)),e.body.push(i(704,176,"0.020",5.2,w,"end",500,n,.2)),e.body.push(p(46,188,668,116,"rgba(8,12,24,.86)","rgba(124,232,255,.12)",6)),e.body.push(i(56,201,"RANKED VARIANTS",5.8,$,"start",800,n,1)),B(e,172,191,96,"★ SAVE AS PRIMARY",$,14),e.body.push(i(640,201,"objective: net %",5.4,w,"end",600,n,.4));const t=["#","SCORE","NET %","SHARPE","TRADES","PARAMETERS"],o=[60,128,214,294,372,446];t.forEach((s,l)=>e.body.push(i(o[l],214,s,5.4,w,"start",700,n,.6))),[["1","0.020%","+0.63%","0.017","184","EMA 1=13, EMA 2=31, risk=1.0"],["2","0.000%","+0.01%","0.003","201","EMA 1=13, EMA 2=22, risk=1.0"],["3","−0.001%","−0.04%","−0.004","150","EMA 1=9, EMA 2=31, risk=1.0"],["4","−0.010%","−0.08%","−0.011","88","EMA 1=21, EMA 2=22, risk=0.5"]].forEach((s,l)=>{const d=220+l*20;l===0&&e.body.push(`<rect x="52" y="${d-10}" width="656" height="18" fill="${$}12" rx="3"/>`),s.forEach((h,c)=>{const u=c===1?l===0?T:v:c===2?h.startsWith("+")?T:D:v;e.body.push(i(o[c],d,h,5.8,u,"start",c===0?800:500,n,.2))})}),e.body.push(i(46,316,"A winner is only a hypothesis: verify it on the OOS tail and forward paper before it becomes a setting.",5.4,w,"start",500,n,0)),e.zones.push({key:"landscape",label:"3D score landscape",x:46,y:48,w:320,h:132},{key:"histogram",label:"Score distribution",x:384,y:48,w:330,h:132},{key:"table",label:"Ranked variants",x:46,y:188,w:668,h:116},{key:"winner",label:"Save winner",x:164,y:188,w:112,h:18},{key:"execution",label:"Execution layer",x:384,y:188,w:120,h:18})}function pa(e){e.accent,U(e,30,10,700,310,"ML LABS","🧠"),e.body.push(p(46,48,668,30,"rgba(0,255,240,.04)","rgba(0,255,240,.16)",6)),["SPY","1h","horizon 5","train 80%","GBM","⚡ TRAIN MODEL","🧠 TRAIN POLICY"].forEach((a,t)=>{const o=54+t*88,r=t>=5;e.body.push(p(o,55,r?96:76,16,r?"rgba(0,255,240,.1)":"rgba(6,10,20,.7)",r?"rgba(0,255,240,.4)":"rgba(255,255,255,.07)",4)),e.body.push(i(o+(r?48:38),66,a,5.5,r?"#00fff0":v,"middle",600,n,.4))}),e.body.push(p(46,88,218,118,"rgba(5,8,17,.86)","rgba(0,255,240,.14)",6)),e.body.push(i(56,101,"TOP FEATURES",5.6,"#00fff0","start",800,n,1)),[["regime trend p",.84,T],["rsi 14",.62,A],["atr %",.5,$],["volume z",.34,I]].forEach(([a,t,o],r)=>{const s=112+r*21;e.body.push(i(56,s+5,String(a),5.4,v,"start",500,n,.11)),e.body.push(p(134,s,96*t,7,String(o),"none",2))}),e.body.push(p(274,88,208,118,"rgba(5,8,17,.86)","rgba(0,255,240,.12)",6)),e.body.push(i(284,101,"PREDICTION CLOUD",5.6,A,"start",800,n,.9));for(let a=0;a<40;a++){const t=288+e.rnd()*180,o=110+e.rnd()*86;e.body.push(`<circle cx="${t.toFixed(1)}" cy="${o.toFixed(1)}" r="${(1.2+e.rnd()*1.8).toFixed(1)}" fill="${e.rnd()>.5?T:D}" opacity=".55"/>`)}e.body.push('<line x1="378" y1="106" x2="378" y2="198" stroke="rgba(255,255,255,.15)" stroke-dasharray="3 3"/>'),e.body.push(p(492,88,222,118,"rgba(5,8,17,.86)","rgba(0,255,240,.12)",6)),e.body.push(i(502,101,"LEARNING CURVE",5.6,$,"start",800,n,.9)),e.body.push(`<path d="M502 186 C530 170 550 150 574 140 C600 128 626 120 654 116 C676 112 694 108 704 107" fill="none" stroke="${A}" stroke-width="1.5"/>`),e.body.push(`<path d="M502 190 C534 182 560 170 590 164 C622 158 660 156 704 158" fill="none" stroke="${D}" stroke-width="1.4" stroke-dasharray="4 3"/>`),e.body.push(i(506,199,"train",5.2,A,"start",500,n,.2)),e.body.push(i(700,199,"held-out",5.2,D,"end",500,n,.2)),e.body.push(p(46,216,380,88,"rgba(8,12,24,.84)","rgba(124,232,255,.12)",6)),e.body.push(i(56,229,"MODEL REGISTRY",5.6,T,"start",800,n,1)),["GBM · direction · 82.1% held-out","MLP · return · 71.4% held-out"].forEach((a,t)=>{const o=238+t*26;e.body.push(p(56,o,358,21,"rgba(6,10,20,.6)","rgba(255,255,255,.06)",4)),e.body.push(i(64,o+9,a,5.6,v,"start",500,n,.2)),e.body.push(i(64,o+17,"sha · trained on 1,600 rows · manifest exported",5,w,"start",500,n,.1)),e.body.push(i(406,o+13,"✕",5.4,D,"end",700,H,0))}),e.body.push(p(438,216,276,88,"rgba(8,12,24,.84)","rgba(180,140,255,.16)",6)),e.body.push(i(448,229,"RL POLICIES · EXCESS VS BASELINE",5.4,$,"start",800,n,.9)),[["DQN",.42,T],["Tabular Q",.18,A],["always-long",0,w]].forEach(([a,t,o],r)=>{const s=240+r*19;e.body.push(i(448,s+5,String(a),5.3,v,"start",500,n,.1)),e.body.push(p(510,s,1+t*150,6,String(o),"none",2))}),e.body.push(i(46,318,"RL is only interesting if it beats always-long and always-flat after costs. The panel says which baseline it beat.",5.3,w,"start",500,n,0)),e.zones.push({key:"train",label:"Training controls",x:46,y:48,w:668,h:30},{key:"features",label:"Features",x:46,y:88,w:218,h:118},{key:"diagnostics",label:"Learning curve",x:492,y:88,w:222,h:118},{key:"models",label:"Model registry",x:46,y:216,w:380,h:88},{key:"policies",label:"RL policies",x:438,y:216,w:276,h:88})}function ua(e){const a=e.accent;U(e,30,10,700,310,"REGIME DETECTION LAB","◈"),e.body.push(p(46,48,668,26,"rgba(180,140,255,.04)","rgba(180,140,255,.16)",5)),["Features: 4","Estimator: HMM","States: 4","Window: 2,000","Save model","Train & evaluate"].forEach((s,l)=>{const d=54+l*100;e.body.push(p(d,53,l>=4?90:84,16,l===5?"rgba(180,140,255,.16)":"rgba(6,10,20,.7)",l===5?"rgba(180,140,255,.5)":"rgba(255,255,255,.07)",3)),e.body.push(i(d+(l>=4?45:42),64,s,5.3,l===5?$:v,"middle",600,n,.3))}),e.body.push(p(46,82,668,92,"rgba(5,8,17,.86)","rgba(180,140,255,.16)",6)),e.body.push(i(56,94,"REGIME TIMELINE",5.6,$,"start",800,n,1));const t=[[T,56,210],[A,266,90],[D,356,50],[T,406,180],[A,586,120]];t.forEach(([s,l,d])=>e.body.push(`<rect x="${l}" y="102" width="${d}" height="48" fill="${s}" opacity=".08"/>`)),Ne(e,56,102,648,48,!0,"rgba(236,244,255,.85)",!1),e.body.push(`<line x1="356" y1="100" x2="356" y2="152" stroke="${I}" stroke-dasharray="3 3"/>`),e.body.push(i(362,150,"read once, never ahead",5,I,"start",600,n,.2)),t.forEach(([s,l,d])=>e.body.push(`<rect x="${l}" y="156" width="${d}" height="6" fill="${s}" opacity=".72"/>`)),e.body.push(i(46,190,"STATE OCCUPANCY",5.6,a,"start",800,n,1));const o=[["Trending",.48,T],["Ranging",.52,A],["Volatile",.12,D]];let r=46;o.forEach(([s,l,d])=>{const h=668*l;e.body.push(`<rect x="${r}" y="196" width="${h}" height="16" fill="${d}" opacity=".32"/>`),e.body.push(i(r+8,207,s,5.6,d,"start",700,n,.3)),r+=h}),e.body.push(i(714,207,"67% / 25% / 8%",5.7,v,"end",600,n,.3)),e.body.push(p(46,222,380,80,"rgba(8,12,24,.84)","rgba(124,232,255,.12)",6)),e.body.push(i(56,235,"FORWARD OUTCOMES BY STATE",5.5,A,"start",800,n,.9)),["Trending","Ranging","Volatile"].forEach((s,l)=>{const d=244+l*18;e.body.push(i(56,d+6,s,5.4,v,"start",500,n,.2)),e.body.push(p(150,d,160*(.7-l*.16),7,l===1?A:l===2?D:T,"none",2)),e.body.push(i(414,d+6,l===2?"wider tails":"+0.4R median",5.2,w,"end",500,n,.1))}),e.body.push(p(438,222,276,80,"rgba(8,12,24,.84)","rgba(180,140,255,.18)",6)),e.body.push(i(448,235,"LIBRARY · SHIP IT",5.5,$,"start",800,n,.9)),["HMM 4-state · saved","Hurst 3-state · saved"].forEach((s,l)=>{const d=244+l*20;e.body.push(p(448,d,256,17,"rgba(6,10,20,.6)","rgba(255,255,255,.06)",3)),e.body.push(i(456,d+11,s,5.3,v,"start",500,n,.2)),e.body.push(i(692,d+11,"use",5.2,A,"end",700,n,.2))}),e.body.push(i(448,292,"Holdout test freezes the model before the tail.",5.2,w,"start",500,n,.1)),e.zones.push({key:"compose",label:"Workbench",x:46,y:48,w:668,h:26},{key:"timeline",label:"Regime timeline",x:46,y:82,w:668,h:92},{key:"occupancy",label:"State occupancy",x:46,y:182,w:668,h:34},{key:"outcomes",label:"Forward outcomes",x:46,y:222,w:380,h:80},{key:"gate",label:"Library & gate",x:438,y:222,w:276,h:80})}function ga(e){const a=e.accent;U(e,30,10,700,310,"OAKGUARD","⬢"),e.body.push(i(46,60,"FIND  →  PROPOSE  →  JUDGE  →  ENFORCE",6.4,a,"start",800,n,1)),[["ORACLES","prove it broken",T],["PROPOSER","writes one rule",A],["REFEREE","hidden variants",$],["PLAYBOOK","enforce everywhere",I]].forEach(([o,r,s],l)=>{const d=46+l*168;e.body.push(p(d,72,148,58,`${s}0e`,`${s}44`,7)),e.body.push(`<circle cx="${d+16}" cy="88" r="7" fill="${s}22" stroke="${s}66"/>`),e.body.push(i(d+16,91,String(l+1),6.5,s,"middle",800,n,0)),e.body.push(i(d+31,91,o,6.4,s,"start",800,n,1)),e.body.push(i(d+12,112,r,5.6,v,"start",500,n,.2)),l<3&&e.body.push(`<path d="M${d+152} 101 L${d+164} 101" stroke="${a}88" stroke-width="1.4" marker-end="url(#${e.uid}-arrow)"/>`)}),e.body.push(p(46,142,400,58,"rgba(45,255,179,.06)","rgba(45,255,179,.24)",7)),e.body.push(i(58,156,"PROMOTED",7,T,"start",800,n,1.2)),e.body.push(i(58,172,"174 / 174 broken variants caught",5.8,v,"start",500,n,.2)),e.body.push(i(58,184,"58 / 58 held out from the editor model",5.8,v,"start",500,n,.2)),e.body.push(i(58,196,"0 false alarms on 46 known-good scripts",5.8,v,"start",500,n,.2)),e.body.push(p(458,142,256,58,"rgba(124,232,255,.04)","rgba(124,232,255,.2)",7)),e.body.push(i(470,156,"THE RULE LANGUAGE",5.8,A,"start",800,n,1)),["window · comparison · family","Data, never code","Every verdict keeps evidence"].forEach((o,r)=>{e.body.push(i(470,170+r*11,o,5.4,v,"start",500,n,.1))}),e.body.push(p(46,210,668,44,"rgba(8,12,24,.86)","rgba(180,140,255,.16)",6)),e.body.push(i(58,224,"REPLAY vs LIVE",5.8,$,"start",800,n,1)),e.body.push(i(58,240,"Replay re-grades the recorded text with today’s referee. Verdicts are never replayed; a live run calls the model.",5.4,w,"start",500,n,.1)),B(e,594,218,50,"REPLAY",$,14),B(e,650,218,56,"RUN LIVE",T,14),e.body.push(p(46,262,668,34,"rgba(8,12,24,.7)","rgba(124,232,255,.1)",5)),e.body.push(i(58,275,"COST",5.6,I,"start",800,n,1)),e.body.push(i(58,287,"3 rules · 7,662 tokens · $0.115 (recorded)   —   every exchange records model, prompt hash and tokens",5.4,v,"start",500,n,.1)),e.body.push(i(46,314,"It proves a rule catches the bug class; it does not prove the strategy makes money.",5.2,w,"start",500,n,0)),e.zones.push({key:"oracles",label:"Oracles",x:46,y:72,w:148,h:58},{key:"proposer",label:"Proposer",x:214,y:72,w:148,h:58},{key:"referee",label:"Referee",x:382,y:72,w:148,h:58},{key:"playbook",label:"Playbook",x:550,y:72,w:148,h:58},{key:"cost",label:"Cost & evidence",x:46,y:262,w:668,h:34})}function ma(e){e.accent,U(e,30,10,700,310,"PERFORMANCE & REVIEW","📊"),vt(e,46,50,668,[["EQUITY","$104,220",I],["REALIZED","+$4,220",T],["UNREALIZED","−$180",D],["WIN RATE","46.8%",A],["PROFIT FACTOR","1.42",$]]),e.body.push(p(46,88,420,112,"rgba(5,8,17,.86)","rgba(255,212,59,.16)",6)),e.body.push(i(56,101,"EQUITY & DRAWDOWN",5.6,I,"start",800,n,1)),Ne(e,58,110,396,72,!0,I,!0),e.body.push(`<path d="M58 172 L58 172 C110 176 150 184 200 180 C260 176 320 190 380 186 C420 184 440 188 454 186" fill="none" stroke="${D}" stroke-width="1" opacity=".7"/>`),e.body.push(i(56,195,"peak-to-trough shading is max drawdown, not every red bar",5,w,"start",500,n,.1)),e.body.push(p(482,88,232,112,"rgba(5,8,17,.86)","rgba(124,232,255,.12)",6)),e.body.push(i(492,101,"EXECUTION QUALITY",5.6,A,"start",800,n,1)),[["Slippage","0.9 tick",T],["Commission","$18.40",v],["Round trips","92",v],["Avg hold","6.2 bars",v]].forEach(([a,t,o],r)=>{e.body.push(i(492,114+r*18,String(a).toUpperCase(),5.2,w,"start",600,n,.4)),e.body.push(i(704,114+r*18,String(t),5.6,String(o),"end",600,n,.3))}),e.body.push(p(46,208,420,94,"rgba(8,12,24,.84)","rgba(124,232,255,.12)",6)),e.body.push(i(56,221,"ROUND TRIPS · RECONCILED",5.5,A,"start",800,n,.9)),["SPY  long  +1.24R","QQQ  short  −0.40R","SPY  long  +0.82R"].forEach((a,t)=>{const o=230+t*20;e.body.push(i(56,o+8,a,5.4,t===1?D:T,"start",500,n,.2)),e.body.push(i(454,o+8,t===1?"2 fills":"1 fill",5,w,"end",500,n,.1))}),e.body.push(p(482,208,232,94,"rgba(8,12,24,.84)","rgba(180,140,255,.16)",6)),e.body.push(i(492,221,"REVIEW",5.5,$,"start",800,n,.9)),e.body.push(i(492,236,"Rule-based findings come first,",5.2,v,"start",500,n,.1)),e.body.push(i(492,246,"then the advisor reads the page.",5.2,v,"start",500,n,.1)),B(e,492,258,84,"◆ ASK ADVISOR",$,16),B(e,584,258,70,"REPORT",I,16),B(e,662,258,44,"EMAIL",A,16),e.body.push(i(46,318,"Live paper account only: nothing here is a real broker balance.",5.2,w,"start",500,n,0)),e.zones.push({key:"account",label:"Account metrics",x:46,y:50,w:668,h:30},{key:"equity",label:"Equity & drawdown",x:46,y:88,w:420,h:112},{key:"diagnostics",label:"Execution quality",x:482,y:88,w:232,h:112},{key:"roundtrips",label:"Round trips",x:46,y:208,w:420,h:94},{key:"report",label:"Review & reports",x:482,y:208,w:232,h:94})}function ba(e){e.accent,U(e,30,10,700,310,"SIGNAL ALERTS","🔔"),e.body.push(p(46,48,400,156,"rgba(5,8,17,.86)","rgba(255,107,139,.16)",6)),e.body.push(i(56,61,"SPY · 1h · FIRINGS MARKED",5.6,D,"start",800,n,.9)),de(e,58,70,300,108,26,{markers:!1}),[92,168,254,330].forEach((a,t)=>{e.body.push(`<line x1="${a}" y1="68" x2="${a}" y2="180" stroke="${D}66" stroke-dasharray="3 4"/>`),e.body.push(`<circle cx="${a}" cy="66" r="6.5" fill="${D}22" stroke="${D}77"/>`),e.body.push(i(a,69,String(t+1),5.8,D,"middle",800,n,0))}),e.body.push(i(58,196,"one firing per closed bar at most — a toast storm cannot hide the signal",5,w,"start",500,n,.1)),e.body.push(p(462,48,252,156,"rgba(8,12,24,.86)","rgba(255,107,139,.14)",6)),e.body.push(i(472,61,"HISTORY · NEWEST 100",5.5,D,"start",800,n,.9)),["SPY 09:30  Bull cross","QQQ 10:15  Regime flip","SPY 11:00  ATR squeeze"].forEach((a,t)=>{const o=70+t*38;e.body.push(p(472,o,232,32,"rgba(6,10,20,.6)","rgba(255,255,255,.06)",4)),e.body.push(i(480,o+12,a,5.4,t===1?A:T,"start",600,n,.2)),e.body.push(i(480,o+22,"atr 1.24 · rsi 68.2 · vol z 1.8",4.9,w,"start",500,n,.1)),e.body.push(i(696,o+20,"›",8,w,"end",500,H,0))}),e.body.push(p(46,216,668,84,"rgba(8,12,24,.84)","rgba(255,212,59,.16)",6)),e.body.push(i(58,230,"FIRE-TIME PROVENANCE",5.6,I,"start",800,n,1)),e.body.push(i(58,246,"The values the script saw at that exact bar — not a recomputation on today’s data.",5.4,v,"start",500,n,.15)),["atr = 1.24","rsi = 68.2","regime = Trending","close = 631.42","fast = 629.88"].forEach((a,t)=>{const o=58+t%3*212,r=256+Math.floor(t/3)*20;e.body.push(p(o,r,196,16,"rgba(6,10,20,.7)","rgba(255,255,255,.06)",3)),e.body.push(i(o+8,r+11,a,5.2,v,"start",500,n,.2))}),e.zones.push({key:"chart",label:"Where it fired",x:46,y:48,w:400,h:156},{key:"history",label:"Firing history",x:462,y:48,w:252,h:156},{key:"provenance",label:"Fire-time variables",x:46,y:216,w:668,h:84},{key:"rules",label:"Alert rules",x:462,y:48,w:252,h:30})}function fa(e){const a=e.accent;e.body.push(p(24,18,712,294,"rgba(6,9,18,.55)","rgba(124,232,255,.08)",10)),e.body.push(i(38,36,"SYNTHETIC INFORMATION LAB",6.8,a,"start",800,n,1.3)),e.body.push(i(722,36,"SIMULATED · NO BACKEND",5.6,I,"end",700,n,.8)),e.body.push(p(36,46,200,252,"rgba(8,12,24,.9)","rgba(124,232,255,.16)",7)),e.body.push(i(48,60,"PARAMETERS",5.6,A,"start",800,n,1)),j(e,48,70,172,"Drift",.56,T),j(e,48,94,172,"Volatility",.4,D),j(e,48,118,172,"Regime persistence",.68,$),j(e,48,142,172,"Jump intensity",.25,I),e.body.push(p(48,164,172,18,"rgba(6,10,20,.7)","rgba(255,255,255,.08)",3)),e.body.push(i(56,176,"Seed  0x8F3A2C",5.6,v,"start",600,n,.3)),B(e,48,194,52,"▶ PLAY",T,18),B(e,106,194,52,"STEP →",A,18),B(e,164,194,56,"🎲 SEED",$,18),e.body.push(i(48,232,"Every control rebuilds the",5.2,w,"start",500,n,.1)),e.body.push(i(48,242,"stream from the seed. Nothing",5.2,w,"start",500,n,.1)),e.body.push(i(48,252,"is hidden.",5.2,w,"start",500,n,.1)),e.body.push(p(48,264,172,20,"rgba(255,212,59,.06)","rgba(255,212,59,.2)",4)),e.body.push(i(56,277,"Generated, not historical",5.2,I,"start",600,n,.2)),e.body.push(p(250,46,474,154,"rgba(5,8,17,.9)","rgba(124,232,255,.16)",7)),e.body.push(i(260,59,"ADAPTIVE STREAM",5.5,A,"start",800,n,.9)),de(e,262,68,420,108,34,{markers:!1}),[[.34,T],[.2,A],[.12,D],[.34,T]].reduce((t,[o,r])=>{const s=262+420*t;return e.body.push(`<rect x="${s}" y="182" width="${420*o}" height="7" fill="${r}" opacity=".7"/>`),t+o},0),e.body.push(i(260,197,"regime shading + drift are part of the report",5,w,"start",500,n,.1)),e.body.push(p(250,210,230,88,"rgba(8,12,24,.86)","rgba(180,140,255,.16)",6)),e.body.push(i(260,223,"INFORMATION STATE",5.4,$,"start",800,n,.9)),e.body.push(i(260,238,"entropy 2.14 bits",5.4,v,"start",500,n,.2)),e.body.push(i(260,250,"trend persistence 0.71",5.4,v,"start",500,n,.2)),e.body.push(i(260,262,"vol clustering 0.58",5.4,v,"start",500,n,.2)),e.body.push(i(260,282,"the generator’s own read of what it made",4.9,w,"start",500,n,.1)),e.body.push(p(494,210,230,88,"rgba(8,12,24,.86)","rgba(124,232,255,.14)",6)),e.body.push(i(504,223,"EXPORT THE EXACT STREAM",5.4,A,"start",800,n,.9)),B(e,504,232,50,"PDF",D,17),B(e,560,232,50,"HTML",A,17),B(e,616,232,50,"JSON",T,17),B(e,672,232,44,"MAIL",$,17),e.body.push(i(504,266,"Same seed, same bars: a reader",5,v,"start",500,n,.1)),e.body.push(i(504,276,"can re-run it and get your result.",5,v,"start",500,n,.1)),e.zones.push({key:"parameters",label:"Parameters & seed",x:36,y:46,w:200,h:252},{key:"stream",label:"Generated stream",x:250,y:46,w:474,h:154},{key:"info",label:"Information state",x:250,y:210,w:230,h:88},{key:"export",label:"Report export",x:494,y:210,w:230,h:88})}function ya(e){const a=e.accent;U(e,38,18,332,292,"NEWS & EVENTS","📰"),[["SPY","Index ETF edges higher as yields slip",A],["EARN","NVDA earnings after the close",T],["FED","FOMC minutes at 14:00 ET",I],["RISK","Oil spikes on supply headline",D]].forEach(([o,r,s],l)=>{const d=54+l*48;e.body.push(p(48,d,312,42,"rgba(8,12,24,.7)","rgba(255,255,255,.05)",5)),e.body.push(p(56,d+6,28,12,`${s}1a`,`${s}66`,3)),e.body.push(i(70,d+15,o,5.2,s,"middle",800,n,.5)),e.body.push(i(90,d+15,r.length>34?`${r.slice(0,34)}…`:r,5.5,ae,"start",500,n,.1)),e.body.push(i(56,d+30,`${9+l}:${l===0?"31":"05"} ET · ${l===2?"high impact":"symbol news"}`,4.9,w,"start",500,n,.1))}),e.body.push(p(48,246,312,52,"rgba(255,212,59,.05)","rgba(255,212,59,.22)",5)),e.body.push(i(58,259,"MACRO BANNER",5.4,I,"start",800,n,.9)),e.body.push(i(58,272,"Fed keywords raise a banner, never",5.1,v,"start",500,n,.1)),e.body.push(i(58,282,"an order. Headlines are context.",5.1,v,"start",500,n,.1)),e.body.push(i(58,292,"Refresh cadence: 2 minutes.",5.1,w,"start",500,n,.1)),e.body.push(p(386,42,336,178,"rgba(5,8,17,.86)","rgba(0,204,255,.14)",6)),e.body.push(i(396,55,"CONTEXT ON THE CHART",5.5,A,"start",800,n,1)),de(e,398,64,300,120,24,{markers:!1}),[120,220,318,420].forEach(o=>{e.body.push(`<line x1="${o}" y1="62" x2="${o}" y2="186" stroke="${I}44" stroke-dasharray="2 4"/>`),e.body.push(`<circle cx="${o}" cy="60" r="2.6" fill="${I}" opacity=".8"/>`)}),e.body.push(i(398,200,"event dots line up with the bars they landed on",5,w,"start",500,n,.1)),e.body.push(p(386,232,336,66,"rgba(8,12,24,.8)","rgba(124,232,255,.1)",5)),e.body.push(i(396,245,"HOW TO USE IT",5.4,a,"start",800,n,.9)),e.body.push(i(396,258,"Read it as risk context before sizing a",5.1,v,"start",500,n,.1)),e.body.push(i(396,268,"trade — not as a signal generator.",5.1,v,"start",500,n,.1)),e.body.push(i(396,284,"A headline is not a backtest.",5.1,I,"start",600,n,.1)),e.zones.push({key:"headlines",label:"Headlines",x:48,y:54,w:312,h:190},{key:"tags",label:"Tags",x:48,y:54,w:90,h:190},{key:"macro",label:"Macro banner",x:48,y:246,w:312,h:52},{key:"chart",label:"Event context",x:386,y:42,w:336,h:178})}function wa(e){U(e,20,10,720,310,"REGIME CLOUD & DETECTOR MENU","◈"),e.body.push(p(36,48,320,218,"rgba(5,8,17,.9)","rgba(124,232,255,.14)",7)),e.body.push(i(46,62,"SPY · 1H · REGIME CLOUD",5.4,A,"start",800,n,.9)),e.body.push(p(46,72,206,18,"rgba(180,140,255,.1)","rgba(180,140,255,.25)",4)),e.body.push(i(56,84,"● TRENDING",5.6,T,"start",800,n,.8)),e.body.push(i(126,84,"Suggest: ADX / ATR ▾",5.2,v,"start",600,n,.3)),e.body.push(i(336,84,"master 1.00×",4.8,I,"end",700,n,.4)),de(e,46,98,300,120,30,{ribbon:!0}),e.body.push(i(46,248,"The ribbon is advisory. The menu chooses which detector writes the label.",4.9,w,"start",500,n,.1)),e.body.push(i(46,260,"No result is shown rather than a made-up state.",4.9,w,"start",500,n,.1)),e.body.push(p(372,48,350,252,"rgba(8,11,22,.96)","rgba(124,232,255,.22)",8)),e.body.push(i(386,64,"REGIME DETECTORS",5.4,A,"start",800,n,1.1)),e.body.push(i(708,64,"10 shipped + saved",4.8,w,"end",600,n,.2)),e.body.push(i(386,84,"MASTER SENSITIVITY:",5.2,I,"start",800,n,.9)),e.body.push(i(486,84,"1.00×",6.2,T,"start",800,n,.2)),e.body.push(`<circle cx="708" cy="81" r="6.5" fill="${I}" stroke="#fff3b0" stroke-width="0.9"/>`),e.body.push(i(708,83.5,"i",5.5,"#2b1a00","middle",800,"Georgia, serif",0)),j(e,386,92,306,null,.5,I),e.body.push(i(386,116,"higher = looser rule cuts · higher confidence · 1.00× neutral",4.8,w,"start",500,n,.1)),e.body.push('<line x1="386" y1="126" x2="708" y2="126" stroke="rgba(124,232,255,.12)"/>'),[["◉","ADX / ATR Pressure",T],["","Efficiency Persistence",v],["","Volatility Structure",v],["","Volume Pressure Balance",v],["+","My 4-state HMM · saved",$],["","… every saved Lab model",w]].forEach(([t,o,r],s)=>{const l=134+s*21;e.body.push(p(386,l,306,18,s===0?"rgba(45,255,179,.07)":"rgba(255,255,255,.015)",s===0?"rgba(45,255,179,.28)":"rgba(255,255,255,.04)",4)),e.body.push(i(394,l+12,`${t} ${o}`,5.2,r,"start",s===0?700:500,n,.1))}),e.body.push(i(386,270,"SAVE MODEL IN THE LAB",5.2,I,"start",800,n,.8)),e.body.push(i(514,270,"→  it appears here on the next open",5,v,"start",500,n,.1)),e.body.push(i(386,285,"The Lab is the referee: fit, evaluate, hold out, then ship.",4.8,w,"start",500,n,.1)),e.zones.push({key:"ribbon",label:"Regime ribbon & dropdown",x:36,y:48,w:320,h:62},{key:"slider",label:"Master sensitivity dial",x:378,y:94,w:338,h:30},{key:"detectors",label:"Every detector in the menu",x:378,y:126,w:338,h:104},{key:"saved",label:"Saved Lab model",x:378,y:218,w:338,h:24},{key:"lab",label:"Regime Detection Lab",x:378,y:250,w:338,h:46})}function va(e){e.accent,U(e,60,12,640,304,"SETTINGS","⚙"),e.body.push(`<circle cx="674" cy="27" r="7" fill="url(#${e.uid}-gold)"/>`),e.body.push(i(674,30,"i",8,"#3a2600","middle",700,"Georgia, serif"));const a=["ACCOUNT","LLM","DATA","TRADING","DISPLAY","UTILITIES","ALL"];let t=76;a.forEach((o,r)=>{const s=o.length*4.5+16;e.body.push(p(t,52,s,18,r===0?A:"rgba(8,11,22,.55)",r===0?A:"rgba(124,232,255,.18)",9)),e.body.push(i(t+s/2,64,o,5.4,r===0?"#06131d":"rgba(225,242,255,.6)","middle",700,n,.5)),t+=s+5}),e.body.push(p(76,78,608,32,`url(#${e.uid}-goldrow)`,`${I}66`,7)),e.body.push(`<circle cx="96" cy="94" r="9" fill="url(#${e.uid}-gold)"/>`),e.body.push(i(96,97.5,"i",10,"#3a2600","middle",700,"Georgia, serif")),e.body.push(i(112,91,"GUIDE",7,I,"start",800,n,1.4)),e.body.push(i(112,102,"The complete operator’s manual — every window, feature and workflow",5.3,"rgba(255,232,186,.7)","start",500,n,.1)),e.body.push(i(668,97,"→",9,I,"end",700,H,0)),e.body.push(p(76,118,296,128,"rgba(8,12,24,.86)","rgba(0,204,255,.16)",6)),e.body.push(i(88,132,"LLM CONFIGURATION",5.8,A,"start",800,n,.9)),["Provider · Meta Model API","Advisor model · muse-spark-1.3","Coder model · muse-spark-1.3","API key · nvap****…I8-X","Test · Connected"].forEach((o,r)=>{e.body.push(p(88,140+r*20,272,16,"rgba(6,10,20,.6)","rgba(255,255,255,.06)",3)),e.body.push(i(96,151+r*20,o,5.2,r===4?T:v,"start",500,n,.15))}),e.body.push(p(388,118,296,128,"rgba(8,12,24,.86)","rgba(255,211,102,.14)",6)),e.body.push(i(400,132,"DISPLAY · GLOW · MARKERS",5.8,I,"start",800,n,.9)),["Background · Stars","Signal markers · arrows","3D scene · bloom 0.8","Interface glow · #2dffb3","Hotkeys · on"].forEach((o,r)=>{e.body.push(p(400,140+r*20,272,16,"rgba(6,10,20,.6)","rgba(255,255,255,.06)",3)),e.body.push(i(408,151+r*20,o,5.2,v,"start",500,n,.15))}),e.body.push(i(76,264,"Saving writes every group at once. Keep Each role on a provider you can test.",5.2,w,"start",500,n,.1)),e.body.push(p(592,274,92,24,"rgba(0,255,136,.1)","rgba(0,255,136,.4)",5)),e.body.push(i(638,290,"SAVE SETTINGS",5.2,T,"middle",800,n,.4)),e.zones.push({key:"rail",label:"Focus rail",x:70,y:46,w:616,h:26},{key:"guide",label:"Guide button",x:76,y:78,w:608,h:32},{key:"cards",label:"Settings cards",x:76,y:118,w:608,h:128},{key:"save",label:"Save",x:586,y:268,w:104,h:32},{key:"info",label:"Info button",x:662,y:16,w:24,h:24})}function xa(e){e.accent,e.body.push(p(24,52,200,168,"rgba(5,8,17,.55)","rgba(124,232,255,.08)",6)),de(e,32,64,176,126,20,{markers:!1}),e.body.push(i(32,210,"the advisor reads this page",5.2,w,"start",500,n,.1)),U(e,246,14,340,300,"TRADE ADVISOR","◆"),e.body.push(i(252,90,"SPY · 1h · 631.42 · 1,200 bars",5.2,v,"start",500,n,.2)),e.body.push('<line x1="252" y1="96" x2="580" y2="96" stroke="rgba(180,140,255,.14)"/>'),e.body.push(i(252,108,"ANALYZE   VOICE   ♾ FREE   CLEAR",5.1,$,"start",700,n,.5)),e.body.push(p(404,120,168,38,"rgba(180,140,255,.14)","rgba(180,140,255,.3)",9)),e.body.push(i(414,134,"What is the risk if I enter",5.3,"#e0d8ff","start",500,n,.1)),e.body.push(i(414,145,"long here?",5.3,"#e0d8ff","start",500,n,.1)),e.body.push(p(252,168,238,58,"rgba(10,16,28,.9)","rgba(180,140,255,.18)",9)),e.body.push(i(262,182,"Key level 626.80 held; ATR 1.24.",5.2,v,"start",500,n,.1)),e.body.push(i(262,193,"First target 636.4, stop 625.9 =",5.2,v,"start",500,n,.1)),e.body.push(i(262,204,"1.9R. Volatility is trending.",5.2,v,"start",500,n,.1)),e.body.push(i(262,218,"◆ chart + volume profile",4.9,$,"start",600,n,.1)),e.body.push(p(252,240,320,26,"rgba(5,8,17,.9)","rgba(180,140,255,.18)",5)),e.body.push(i(262,257,"Ask about the chart…",5.2,"rgba(255,255,255,.25)","start",500,H,0)),e.body.push(p(552,243,18,20,"rgba(180,140,255,.16)","rgba(180,140,255,.4)",5)),e.body.push(i(561,257,"↑",7,$,"middle",700,H,0)),e.body.push(p(252,272,320,30,"rgba(8,12,24,.8)","rgba(124,232,255,.1)",5)),e.body.push(i(262,284,"📎 attach",5,v,"start",500,n,.2)),e.body.push(i(318,284,"👁 review",5,v,"start",500,n,.2)),e.body.push(i(378,284,"🎤 voice",5,v,"start",500,n,.2)),e.body.push(i(562,284,"auto-accept · prefer 3D",4.7,w,"end",500,n,.05)),e.zones.push({key:"context",label:"Chart context",x:246,y:82,w:340,h:30},{key:"messages",label:"Conversation",x:246,y:114,w:340,h:120},{key:"tools",label:"Analyze / voice",x:246,y:100,w:340,h:14},{key:"input",label:"Input & attachments",x:246,y:236,w:340,h:36},{key:"chart",label:"What it can see",x:24,y:52,w:200,h:168})}function ka(e){const a=e.accent;U(e,30,10,700,310,"VOLUME PROFILE","▥"),e.body.push(p(44,48,430,236,"rgba(5,8,17,.86)","rgba(180,140,255,.16)",6)),de(e,56,60,330,180,30,{markers:!1}),e.body.push(i(56,254,"CANDLES · SIDE PROFILE · LOOKBACK = VISIBLE WINDOW",5.4,w,"start",700,n,.8)),e.body.push(p(484,48,142,236,"rgba(8,12,24,.86)","rgba(180,140,255,.2)",6));for(let o=0;o<20;o++){const r=12+Math.abs(Math.sin(o*.4+.3))*92,s=60+o*10.6,l=o>=5&&o<=13;e.body.push(`<rect x="${618-r}" y="${s}" width="${r}" height="7" fill="${l?$:A}" opacity="${l?.55:.25}" rx="1.4"/>`)}const t=60+9*10.6;e.body.push(`<line x1="490" y1="${t+3}" x2="618" y2="${t+3}" stroke="${I}" stroke-width="1.4" stroke-dasharray="5 3"/>`),e.body.push(i(490,t-3,"POC",5.4,I,"start",800,n,.8)),e.body.push(i(552,276,"VAH / VAL",5,w,"middle",600,n,.1)),e.body.push(p(636,48,78,236,"rgba(8,12,24,.86)","rgba(124,232,255,.12)",6)),e.body.push(i(675,60,"PROFILE",5,a,"middle",800,n,.7)),["Side","Bars","18 bins","VA 70%","POC","HVN/LVN","Delta","Theme"].forEach((o,r)=>{e.body.push(p(644,66+r*25,62,17,r<2?`${a}12`:"rgba(6,10,20,.7)",r<2?`${a}44`:"rgba(255,255,255,.06)",3)),e.body.push(i(675,78+r*25,o,4.9,r<2?a:v,"middle",500,n,.1))}),e.body.push(i(30,314,"Profile width narrows the chart; the profile never covers candles or price labels.",5.2,w,"start",500,n,0)),e.zones.push({key:"profile",label:"Profile gutter",x:484,y:48,w:142,h:236},{key:"poc",label:"POC",x:484,y:140,w:142,h:28},{key:"value",label:"Value area",x:484,y:96,w:142,h:104},{key:"delta",label:"Delta / nodes",x:636,y:140,w:78,h:140},{key:"settings",label:"Profile settings",x:636,y:48,w:78,h:90})}function Ta(e,a){const t=e.accent,o=a.labels&&a.labels.length?a.labels.slice(0,6):["DATA","SIGNAL","EXECUTION","REVIEW"],r=o.length;e.body.push(p(24,34,712,236,"rgba(6,9,18,.5)","rgba(124,232,255,.07)",10));const s=Math.min(r,3);if(o.forEach((l,d)=>{const h=d>=3,c=h?d-3:d,u=h?r-3:s,b=168,m=(712-b*u)/(u+1),f=24+m+c*(b+m),y=h?168:62;if(e.body.push(p(f,y,b,76,`${t}0d`,`${t}3d`,8)),e.body.push(`<circle cx="${f+18}" cy="${y+18}" r="9" fill="${t}20" stroke="${t}66"/>`),e.body.push(i(f+18,y+22,String(d+1),7.2,t,"middle",800,n,0)),e.body.push(i(f+34,y+22,l,6.4,ae,"start",700,n,.4)),e.body.push(i(f+12,y+46,"step "+String(d+1).padStart(2,"0"),5.2,w,"start",500,n,.4)),e.body.push(p(f+12,y+54,96,4,"rgba(255,255,255,.06)","none",2)),e.body.push(p(f+12,y+54,96*(.35+d*.12),4,t,"none",2)),!h&&d<s-1){const x=f+b+6;e.body.push(`<path d="M${x} ${y+38} L${x+m-12} ${y+38}" stroke="${t}99" stroke-width="1.3" marker-end="url(#${e.uid}-arrow)"/>`)}}),r>3){const d=o.length-1-3,h=r-3,c=168,u=(712-c*h)/(h+1),b=24+u+d*(c+u);e.body.push(`<path d="M${b+c/2} 150 C${b+c/2} 118 ${b-20} 130 360 150" fill="none" stroke="${t}55" stroke-dasharray="4 4" marker-end="url(#${e.uid}-arrow)"/>`)}e.body.push(i(40,292,"Each stage is observable. If a number looks wrong, walk the chain left until the first stage that disagrees.",5.4,w,"start",500,n,.1)),o.forEach((l,d)=>{const h=d>=3,c=h?d-3:d,u=h?r-3:s,b=168,m=(712-b*u)/(u+1),f=24+m+c*(b+m),y=h?168:62;e.zones.push({key:`s${d+1}`,label:l,x:f,y,w:b,h:76})})}function Sa(e){const a=e.accent,t=`url(#${e.uid}-gold)`;U(e,24,22,252,192,"SIGNAL MODELS (2)","◉"),e.body.push(`<circle cx="203" cy="37" r="6.2" fill="${t}" stroke="rgba(43,26,0,.55)" stroke-width="1"/>`),e.body.push(i(203,40,"i",7.2,"#2b1a00","middle",700,"Georgia, serif",0)),e.body.push(p(32,54,74,15,"rgba(45,255,179,.1)","rgba(45,255,179,.38)",4)),e.body.push(i(69,64.5,"⬢ OAKGUARD",5.4,T,"middle",700,n,.8)),[["CCI","Oscillators",$],["Lorentzian","Machine Learning",A]].forEach(([l,d,h],c)=>{const u=76+c*42;e.body.push(p(32,u,232,36,"rgba(13,19,36,.82)","rgba(255,255,255,.055)",6)),e.body.push(`<rect x="32" y="${u+6}" width="2" height="24" fill="${h}" opacity=".8"/>`),e.body.push(i(42,u+15,l,8,h,"start",700,n,.3)),e.body.push(i(42,u+27,d,5.6,w,"start",600,n,.3)),["⚙","📊","🤖","✕"].forEach((b,m)=>{const f=196+m*16;e.body.push(p(f,u+11,13,13,"rgba(8,11,22,.7)","rgba(255,255,255,.12)",3)),e.body.push(i(f+6.5,u+20.5,b,5.6,m===3?D:v,"middle",600,H,0))})}),e.body.push(i(32,202,"one row = one running instance",5.4,w,"start",500,n,.3)),U(e,290,22,206,214,"MODEL INPUTS","⚙"),e.body.push(`<circle cx="423" cy="37" r="6.2" fill="${t}" stroke="rgba(43,26,0,.55)" stroke-width="1"/>`),e.body.push(i(423,40,"i",7.2,"#2b1a00","middle",700,"Georgia, serif",0)),e.body.push(p(298,54,190,20,"rgba(45,255,179,.06)","rgba(45,255,179,.22)",5)),e.body.push(p(304,60,8,8,"rgba(45,255,179,.2)","rgba(45,255,179,.6)",2)),e.body.push(i(318,68,"Dashboard",6.4,T,"start",700,H,0)),e.body.push(i(478,68,"metrics shown",5.2,w,"end",500,n,.2)),e.body.push(i(298,88,"PARAMETERS: CCI",5.6,"rgba(180,140,255,.75)","start",700,n,1)),[["Length",.42,"20"],["Overbought",.82,"100"],["Oversold",.22,"−100"]].forEach(([l,d,h],c)=>{const u=100+c*24;e.body.push(i(298,u+8,String(l),5.6,v,"start",500,n,.2)),e.body.push(`<line x1="348" y1="${u+5}" x2="426" y2="${u+5}" stroke="rgba(255,255,255,.12)" stroke-width="2" stroke-linecap="round"/>`),e.body.push(`<line x1="348" y1="${u+5}" x2="${348+78*Number(d)}" y2="${u+5}" stroke="${a}" stroke-width="2" stroke-linecap="round"/>`),e.body.push(`<circle cx="${348+78*Number(d)}" cy="${u+5}" r="3.4" fill="${a}" stroke="rgba(6,10,20,.9)" stroke-width="1"/>`),e.body.push(p(432,u-2,40,14,"rgba(8,11,22,.8)","rgba(255,255,255,.1)",3)),e.body.push(i(452,u+8,String(h),5.8,ae,"middle",700,n,.2))}),e.body.push(p(298,184,190,18,"rgba(8,11,22,.7)","rgba(180,140,255,.16)",4)),e.body.push(i(305,196,"🔗 webhook URL for alerts…",5.4,w,"start",500,n,.2)),e.body.push(p(452,184,36,18,"rgba(255,255,255,.03)","rgba(255,255,255,.12)",4)),e.body.push(i(470,196,"Test",5.4,v,"middle",600,n,.2)),e.body.push(i(298,218,"a change re-runs this instance only",5.2,w,"start",500,n,.2)),U(e,518,22,218,214,"DASHBOARD","▦"),e.body.push(`<circle cx="651" cy="37" r="6.2" fill="${t}" stroke="rgba(43,26,0,.55)" stroke-width="1"/>`),e.body.push(i(651,40,"i",7.2,"#2b1a00","middle",700,"Georgia, serif",0)),e.body.push(i(526,62,"CCI",8.4,$,"start",700,n,.3)),e.body.push(i(548,62,"[Oscillators]",5.6,w,"start",500,n,.2)),e.body.push(i(526,76,"▲ LONG",6.4,T,"start",800,n,.6)),e.body.push(i(526,94,"Oscillator",5.2,w,"start",600,n,.4)),e.body.push(i(534,108,"−101.1",7.4,"#ffa94d","start",700,n,.2)),e.body.push(`<rect x="574" y="${101.5}" width="7" height="7" rx="1.6" fill="#ffa94d"/>`),e.body.push(i(586,108,"CCI:",6.2,v,"start",500,n,.2)),e.body.push(i(526,126,"Levels",5.2,w,"start",600,n,.4)),[["100.00",D],["−100.00",T],["0.00",w]].forEach(([l,d],h)=>{const c=140+h*14;e.body.push(i(534,c,String(l),6,String(d),"start",700,n,.2)),e.body.push(`<rect x="582" y="${c-5}" width="6" height="6" rx="1.4" fill="${d}"/>`)}),e.body.push(i(526,200,"Signals:",5.8,v,"start",500,n,.2)),e.body.push(i(560,200,"19L",5.8,T,"start",700,n,.2)),e.body.push(i(578,200,"/",5.8,w,"start",500,n,.2)),e.body.push(i(586,200,"25S",5.8,D,"start",700,n,.2)),e.body.push(i(526,222,"latest value of every plot",5.2,w,"start",500,n,.2));const r=268;e.body.push(`<line x1="60" y1="${r+12}" x2="700" y2="${r+12}" stroke="rgba(124,232,255,.12)" stroke-dasharray="3 5"/>`),[[96,"◉","ROSTER"],[380,"⚙","INPUTS"],[664,"▦","DASHBOARD"]].forEach(([l,d,h])=>{e.body.push(`<circle cx="${l}" cy="${r+12}" r="11" fill="rgba(10,16,30,.95)" stroke="${a}55"/>`),e.body.push(i(l,r+16,String(d),8,a,"middle",700,H,0)),e.body.push(i(l,r+34,String(h),5.6,v,"middle",700,n,1.2))}),e.body.push(`<path d="M108 ${r+12} L366 ${r+12}" stroke="${a}55" stroke-width="1.2" marker-end="url(#${e.uid}-arrow)"/>`),e.body.push(`<path d="M392 ${r+12} L650 ${r+12}" stroke="${a}55" stroke-width="1.2" marker-end="url(#${e.uid}-arrow)"/>`),e.body.push(i(380,306,"The row you arm is the model whose inputs you tune and whose metrics you read.",5.2,w,"middle",500,n,.1)),e.zones.push({key:"list",label:"The roster",x:20,y:20,w:260,h:198},{key:"inputs",label:"Model Inputs",x:286,y:20,w:214,h:220},{key:"dashboard",label:"Dashboard",x:514,y:20,w:226,h:220},{key:"guide",label:"Field-guide coin",x:194,y:28,w:16,h:16},{key:"chain",label:"The chain",x:44,y:252,w:676,h:58})}function Ea(e){const a=e.accent;e.body.push(p(28,22,704,286,"rgba(6,9,18,.5)","rgba(124,232,255,.07)",10)),e.body.push(i(44,42,"KEYBOARD MAP",7,a,"start",800,n,1.4)),e.body.push(i(716,42,"NUMLOCK ON",5.4,I,"end",700,n,.8)),[["N7","RECT"],["N8","FIB"],["N9","CHANNEL"],["N+","TEXT"],["N4","TREND"],["N5","H-LINE"],["N6","RAY"],["N-","UNDO"],["N1","VP"],["N2","EDITOR"],["N3","FRAME"],["N0","3D"]].forEach(([o,r],s)=>{const l=s%4,d=Math.floor(s/4),h=52+l*54,c=58+d*48;e.body.push(p(h,c,44,38,`${a}10`,`${a}4d`,6)),e.body.push(i(h+22,c+18,o,7,a,"middle",700,n,.3)),e.body.push(i(h+22,c+30,r,4.2,w,"middle",500,n,.1))}),e.body.push(i(52,208,"N*  clear all   ·   N.  deselect   ·   N/  eraser   ·   N- undo",5,w,"start",500,n,.1)),e.body.push(i(300,66,"CHART & DRAWING",5.6,a,"start",800,n,1)),e.body.push(p(300,76,200,74,"rgba(8,12,24,.7)","rgba(255,255,255,.06)",5)),["Numpad 0-3   view & tools","Numpad 4-9   drawings","Numpad + / - * .  edits","Delete / Esc  selection"].forEach((o,r)=>{e.body.push(i(310,90+r*15,o,5.2,v,"start",500,n,.1))}),e.body.push(i(300,170,"PAPER ORDERS",5.6,D,"start",800,n,1)),[["Alt + Shift + B","market buy"],["Alt + Shift + S","market sell"],["Alt + Shift + X","close all"]].forEach(([o,r],s)=>{e.body.push(p(300,180+s*24,104,18,"rgba(255,107,139,.08)","rgba(255,107,139,.3)",4)),e.body.push(i(352,192+s*24,o,5.2,D,"middle",700,n,.2)),e.body.push(i(414,192+s*24,r,5.2,v,"start",500,n,.1))}),e.body.push(p(528,76,188,188,"rgba(8,12,24,.7)","rgba(124,232,255,.1)",5)),e.body.push(i(540,90,"FIXED, NOT REBINDABLE",5.4,A,"start",800,n,.8)),["Trading keys need a modifier.","Numpad keys need NumLock.","One toggle disables all.","The display reads the same","registry the runtime uses,","so it cannot drift."].forEach((o,r)=>{e.body.push(i(540,106+r*15,o,5.1,v,"start",500,n,.08))}),e.body.push(i(44,296,"Mouse and menus keep working when shortcuts are off — the toggle is not a lockout.",5.2,w,"start",500,n,.1)),e.zones.push({key:"chart",label:"Chart & tools",x:40,y:50,w:230,h:200},{key:"draw",label:"Drawings",x:40,y:94,w:230,h:200},{key:"trade",label:"Paper orders",x:290,y:164,w:230,h:88},{key:"toggle",label:"Master toggle",x:528,y:76,w:188,h:188})}const me=420,le=360,_e=["Chart","Trade","Advisor","Perf","Scripts","Settings"],Me={terminal:{kicker:"CHART TAB",title:"Terminal",tab:0,preview:"chart",rows:[{label:"Six tabs",detail:"Chart, Trade, Advisor, Perf, Scripts, Settings"},{label:"Hot actions",detail:"☰ carries every chart action"},{label:"Sheets",detail:"Everything else opens bottom-up"}],caption:"The phone shell: six tabs, a chart at the centre, and sheets for everything else."},chart:{kicker:"CHART TAB",title:"Chart",tab:0,preview:"chart",rows:[{label:"Price",detail:"Candles, bars and drawings"},{label:"Regime",detail:"Advisory strip under price"},{label:"Layers",detail:"VP gutter and signal markers"}],caption:"The phone chart: price, the advisory regime strip, and the volume-profile and signal layers."},deck:{kicker:"CONTROL DECK",title:"Control Deck",tab:0,preview:"deck",rows:[{label:"View & profile",detail:"2D/3D, pane focus, frame and reset"},{label:"Signals & models",detail:"Editor, backtest, optimize, ML, regime and alerts"},{label:"Data & appearance",detail:"Auto refresh, render mode and chart layers"}],caption:"The phone Control Deck, opened from ☰: the desktop’s job groups, sized for touch."},trading:{kicker:"TRADE TAB",title:"Trade",tab:1,preview:"list",rows:[{label:"Ticket",detail:"Buy, sell, quantity and order type"},{label:"Positions",detail:"Open exposure and P&L"},{label:"Orders",detail:"Working orders and fills"}],caption:"The phone ticket and account, on the Trade tab."},analysis:{kicker:"SCRIPTS TAB",title:"Saved models",tab:4,preview:"list",rows:[{label:"Primary",detail:"Current script settings"},{label:"Library",detail:"Saved signals and indicator models"},{label:"Source",detail:"Script text and image assets"}],caption:"The phone Scripts tab: saved signals, script source and image assets; run manifests stay desktop-only."},editor:{kicker:"SCRIPTS TAB",title:"Editor",tab:4,preview:"code",rows:[{label:"Script",detail:"OakScript source and inputs"},{label:"Agent",detail:"Ask, diff and accept"},{label:"Test",detail:"Validate and test run"}],caption:"The phone editor: script, agent and test run in one tab."},visual:{kicker:"CHART TAB",title:"3D view",tab:0,preview:"chart",rows:[{label:"Render",detail:"Candles and indicator geometry"},{label:"Markers",detail:"Signal shapes, size and glow"},{label:"VP",detail:"Profile settings only"}],caption:"The phone 3D view: the same chart layers, without the desktop Scene Editor."},backtest:{kicker:"SCRIPTS TAB",title:"Time Machine",tab:4,preview:"metrics",rows:[{label:"Config",detail:"Bars, split and execution"},{label:"Result",detail:"Equity curve and stats"},{label:"Log",detail:"Trades and CSV"}],caption:"The phone Time Machine: Data/Direction config, split-marked equity, provenance run record and the trade log."},optimizer:{kicker:"SCRIPTS TAB",title:"Optimizer",tab:4,preview:"metrics",rows:[{label:"Grid",detail:"Numeric inputs together"},{label:"Objective",detail:"Score and ranked variants"},{label:"Save",detail:"Approve the winner"}],caption:"The phone Optimizer: the same grid, with a 60/120/200 run cap and the full combination count shown."},ml:{kicker:"SCRIPTS TAB",title:"ML Labs",tab:4,preview:"metrics",rows:[{label:"Train",detail:"Supervised or policy"},{label:"Models",detail:"Registry and metrics"},{label:"Use",detail:"ml.predict and rl.action"}],caption:"The phone ML Lab: train, select and reference a model from a script."},regime:{kicker:"CHART TAB",title:"Regime",tab:0,preview:"chart",rows:[{label:"Strip",detail:"Regime read; tap the chip to switch detectors"},{label:"Detector menu",detail:"Built-in and saved Lab models + Master Sensitivity"},{label:"Lab",detail:"Timeline, occupancy, forward stats"}],caption:"The phone keeps the advisory regime strip, a detector menu with every built-in and saved model, and a Regime Lab evaluation on the chart bars; custom model training stays on the desktop."},sensitivity:{kicker:"CHART TAB",title:"Regime policy",tab:0,preview:"chart",rows:[{label:"Detector",detail:"The method that classifies"},{label:"Preset",detail:"What the policy allows"},{label:"Sensitivity",detail:"Master slider in the chart header detector menu"}],caption:"The phone exposes detector and rule preset; Master Sensitivity moved to the chart header detector menu, while brightness and custom model training stay in the desktop Lab."},oakguard:{kicker:"CHART TAB",title:"OakGuard",tab:0,preview:"code",rows:[{label:"Propose",detail:"The live proposal loop"},{label:"Referee",detail:"Gates against broken variants"},{label:"Playbook",detail:"Promoted rules"}],caption:"The phone OakGuard: propose, grade and promote, with the report beside it."},performance:{kicker:"PERF TAB",title:"Performance",tab:3,preview:"metrics",rows:[{label:"Stats",detail:"Win rate, expectancy, drawdown"},{label:"Curve",detail:"Equity and round trips"},{label:"Report",detail:"Share the self-contained HTML"}],caption:"The phone Performance tab: the account review and its shareable report."},alerts:{kicker:"CONTROL DECK",title:"Alerts",tab:0,preview:"list",rows:[{label:"History",detail:"Every firing, de-duplicated"},{label:"Explain",detail:"The script variables at the bar"},{label:"Journal",detail:"Alerts in the storyboard"}],caption:"The phone alert history and Explain This Signal, opened from the Control Deck."},synthetic:{kicker:"CONTROL DECK",title:"Synthetic data",tab:0,preview:"chart",rows:[{label:"Generate",detail:"Seeded adaptive stream"},{label:"Read",detail:"Chart, summary and per-bar state"},{label:"Report",detail:"Self-contained HTML share"}],caption:"The phone Synthetic Lab generates the same seeded stream as the desktop, with the chart, every summary metric and a shareable report."},news:{kicker:"CONTROL DECK",title:"News",tab:0,preview:"list",rows:[{label:"Headlines",detail:"Symbol news with tags"},{label:"Macro",detail:"Fed and calendar context"},{label:"Feed",detail:"Loaded through the paired backend"}],caption:"The phone News sheet: tagged headlines and macro context from the paired backend."},settings:{kicker:"SETTINGS TAB",title:"Settings",tab:5,preview:"guide",rows:[{label:"Guide",detail:"The gold card opens this manual"},{label:"Pairing",detail:"PC address and token"},{label:"Display",detail:"Theme, markers and accessibility"}],caption:"The phone Settings tab: the same gold Guide card above the pairing and display cards."},advisor:{kicker:"ADVISOR TAB",title:"Advisor",tab:2,preview:"list",rows:[{label:"Context",detail:"Chart, regime and alerts"},{label:"Chat",detail:"Grounded answers and tools"},{label:"Voice",detail:"Push-to-talk on the phone"}],caption:"The phone Advisor: chart context, conversation and push-to-talk voice."},vp:{kicker:"CHART TAB",title:"Volume profile",tab:0,preview:"chart",rows:[{label:"Profile",detail:"Bins beside the price"},{label:"Value",detail:"POC, VAH and VAL"},{label:"Sessions",detail:"Naked POCs and anchors"}],caption:"The phone volume profile: the same bins, value area, sessions and anchors beside price."},flow:{kicker:"DIAGNOSTIC",title:"Data flow",tab:0,preview:"code",rows:[{label:"Feed",detail:"Live, Yahoo or cache"},{label:"Engine",detail:"Bars to script to result"},{label:"Check",detail:"Stop at the first disagreement"}],caption:"The same diagnostic order on the phone: feed, bars, script, engine, result."},keys:{kicker:"TOUCH",title:"Gestures",tab:0,preview:"list",rows:[{label:"Pan",detail:"One finger"},{label:"Zoom",detail:"Pinch, tap to reset"},{label:"Long press",detail:"Crosshair"}],caption:"The phone uses touch: pan, pinch, tap, double-tap and long-press; the desktop key map does not apply."},signals:{kicker:"CHART TAB",title:"Signal models",tab:0,preview:"chart",rows:[{label:"Models",detail:"The automated roster"},{label:"Inputs",detail:"Parameters and overrides"},{label:"Dashboard",detail:"The metrics band"}],caption:"The phone signal chain: model roster, inputs and the dashboard band."}},xt={library:{kicker:"SCRIPTS TAB",title:"Library",tab:4,preview:"code",rows:[{label:"Signals",detail:"Saved indicators and scripts"},{label:"Docs",detail:"Generated language reference"},{label:"Images",detail:"Script image assets"}],caption:"The phone Scripts tab: saved signals, the generated Docs reference and script image assets."},"model-inputs":{kicker:"CHART TAB",title:"Model inputs",tab:0,preview:"list",rows:[{label:"Inputs",detail:"Only what the script declares"},{label:"Scope",detail:"One chart instance"},{label:"Apply",detail:"Re-runs when a value changes"}],caption:"The phone parameter sheet: only the inputs a script declares, scoped to the chart instance."},"oakscript-docs":{kicker:"SCRIPTS TAB",title:"Docs",tab:4,preview:"docs",rows:[{label:"Categories",detail:"Basics, plotting, 3D, library, agent"},{label:"Search",detail:"Every builtin, filtered on device"},{label:"Reference",detail:"Generated from the runtime registry"}],caption:"The phone OakScript Docs panel: category tabs, search and the generated reference, opened from Scripts → 📖 Docs."},"drawing-rail":{kicker:"CHART TAB",title:"Draw",tab:0,preview:"chart",rows:[{label:"Draw mode",detail:"☰ → ✎ Draw turns touch drawing on"},{label:"Tools",detail:"Trend lines, levels and shapes"},{label:"Keep",detail:"Drawings stay with the chart"}],caption:"The phone drawing surface: ☰ → Draw, then draw straight on the chart with touch."},"action-bar":{kicker:"CHART TAB",title:"Hot actions",tab:0,preview:"list",rows:[{label:"☰ Hot actions",detail:"Symbol, timeframe, bars, models, editor, deck, settings"},{label:"Chart header",detail:"View + “Add a signal model”"},{label:"VP, 3D & OakGuard",detail:"Live on/off chips; OakGuard verifies the active models"}],caption:"The phone action bar is the ☰ hot-action stack: the desktop bar’s jobs, thumb-sized."},demo:{kicker:"DEMO MODE",title:"Demo mode",tab:0,preview:"chart",rows:[{label:"Generated bars",detail:"?demo=1 locks the feed synthetic"},{label:"Honest label",detail:"The DEMO badge never pretends"},{label:"Ephemeral",detail:"The public demo saves nothing"}],caption:"The phone demo: the same shell, generated bars and an honest DEMO badge, with no saved state."},workflow:{kicker:"DAILY LOOP",title:"Research loop",tab:0,preview:"flow",rows:[{label:"Read",detail:"Regime, event risk and the feed label"},{label:"Write & replay",detail:"Scripts → Editor, then Time Machine"},{label:"Stress & ship",detail:"Optimizer, holdout, then paper"}],caption:"The daily loop on the phone: read the state, write, replay, stress, then let paper execution referee."},dashboard:{kicker:"CHART TAB",title:"Dashboard",tab:0,preview:"metrics",rows:[{label:"Metrics band",detail:"One section per running model"},{label:"Eligibility",detail:"Only scripts with observable output"},{label:"Toggle",detail:"☰ → Control Deck → Appearance → Dashboard metrics"}],caption:"The phone dashboard band: one section per running model, toggled from Control Deck → Appearance."}};function Aa(e,a,t,o,r,s){const l=e.accent;if(e.body.push(p(a,t,o,r,"rgba(6,10,20,.8)","rgba(124,232,255,.16)",8)),s==="chart"){for(let c=1;c<4;c++)e.body.push(`<line x1="${a+8}" y1="${t+c*(r/4)}" x2="${a+o-8}" y2="${t+c*(r/4)}" stroke="rgba(124,232,255,.08)" stroke-width="1"/>`);let d=a+12,h=t+r/2;for(let c=0;c<16;c++){const u=e.rnd()>.45,b=t+r/2+(e.rnd()-.5)*r*.45,m=4+e.rnd()*(r*.22),f=u?T:D;e.body.push(`<line x1="${d+5}" y1="${b-m/2}" x2="${d+5}" y2="${b+m/2}" stroke="${f}" stroke-width="1" opacity=".8"/>`),e.body.push(`<rect x="${d}" y="${b-m/2}" width="10" height="${m}" rx="1" fill="${f}" opacity=".72"/>`),e.body.push(`<line x1="${d-3}" y1="${h}" x2="${d+12}" y2="${b}" stroke="${A}" stroke-width="1" opacity=".7"/>`),h=b,d+=17}e.body.push(i(a+10,t+12,"PRICE",8.5,l,"start",800,n,.9))}else if(s==="guide"){e.body.push(p(a+9,t+10,o-18,30,`url(#${e.uid}-goldrow)`,`${I}66`,6)),e.body.push(`<circle cx="${a+25}" cy="${t+25}" r="8" fill="url(#${e.uid}-gold)"/>`),e.body.push(i(a+25,t+28,"i",9,"#3a2600","middle",700,"Georgia, serif")),e.body.push(i(a+38,t+22,"GUIDE",9,I,"start",800,n,1.2)),e.body.push(i(a+38,t+31,"Every window, feature and workflow",8,"rgba(255,232,186,.7)","start",500,n,.1)),e.body.push(i(a+o-14,t+28,"→",9,I,"end",700,H));for(let d=0;d<2;d++)e.body.push(p(a+9,t+46+d*16,o-18,12,"rgba(8,11,22,.6)","rgba(255,255,255,.06)",3)),e.body.push(i(a+16,t+55+d*16,d===0?"PAIRING · PC ADDRESS":"DISPLAY · MARKERS",7.5,v,"start",600,n,.5))}else if(s==="code")[["indicator(",A],['  title = "Signal"',v],["  input int len = 14",v],["  plot(ema(close, len))",$],['  alert("cross")',T]].forEach(([h,c],u)=>e.body.push(i(a+12,t+18+u*13,h,8,c,"start",500,n,.1)));else if(s==="metrics"){for(let d=0;d<3;d++)e.body.push(p(a+9+d*92,t+9,84,28,"rgba(8,12,24,.7)","rgba(124,232,255,.1)",5)),e.body.push(i(a+17+d*92,t+21,["WIN","PF","DD"][d],8,l,"start",800,n,.8)),e.body.push(i(a+17+d*92,t+31,["61%","1.8","2.4R"][d],10,ae,"start",700,n,.2));e.body.push(`<path d="M${a+10} ${t+68} L${a+55} ${t+56} L${a+100} ${t+60} L${a+150} ${t+42} L${a+205} ${t+48} L${a+260} ${t+28} L${a+282} ${t+32}" fill="none" stroke="${T}" stroke-width="1.4"/>`)}else if(s==="docs"){e.body.push(p(a+8,t+7,o-16,15,"rgba(5,8,18,.9)","rgba(124,232,255,.14)",5)),e.body.push(i(a+14,t+17,"⌕  search the reference",8,v,"start",500,n,.2)),["BASICS","PLOTTING","3D","LIBRARY"].forEach((d,h)=>{const c=h===0;e.body.push(p(a+8+h*53,t+27,49,12,c?`${l}26`:"rgba(8,12,24,.7)",c?`${l}66`:"rgba(255,255,255,.08)",4)),e.body.push(i(a+32+h*53,t+35,d,5.6,c?l:w,"middle",700,n,.4))});for(let d=0;d<2;d++)e.body.push(i(a+9,t+51+d*12,d===0?"input()":"plot()",6.4,d===0?A:$,"start",700,n,.3)),e.body.push(i(a+45,t+51+d*12,d===0?"declare a tunable parameter":"draw a series on the chart",6.4,v,"start",500,n,.1))}else if(s==="deck")[["VIEW",["2D","3D","PANE"],l],["SIGNALS & MODELS",["EDITOR","BACKTEST","OPTIMIZE"],A],["DATA · PERFORMANCE",["AUTO","RENDER","LAYERS"],I]].forEach(([h,c,u],b)=>{const m=t+6+b*24;e.body.push(i(a+8,m+6,h,6.2,u,"start",800,n,.9)),c.forEach((f,y)=>{e.body.push(p(a+122+y*56,m-3,51,13,"rgba(8,12,24,.72)","rgba(255,255,255,.1)",4)),e.body.push(i(a+147+y*56,m+6,f,5.2,v,"middle",700,n,.3))})});else if(s==="flow")["READ","WRITE","REPLAY","STRESS","SHIP","OBSERVE"].forEach((h,c)=>{const u=a+8+c%3*95,b=t+16+Math.floor(c/3)*30;e.body.push(p(u,b,76,20,"rgba(8,12,24,.75)",`${l}44`,5)),e.body.push(i(u+38,b+13,h,6.4,ae,"middle",800,n,.5)),c%3<2&&e.body.push(`<line x1="${u+76}" y1="${b+10}" x2="${u+95}" y2="${b+10}" stroke="${l}" stroke-width="1" opacity=".55"/>`)}),e.body.push(`<path d="M${a+176} ${t+36} C ${a+196} ${t+46}, ${a+206} ${t+46}, ${a+206} ${t+56}" fill="none" stroke="${l}" stroke-width="1" opacity=".55"/>`);else for(let d=0;d<4;d++)e.body.push(`<circle cx="${a+16}" cy="${t+17+d*15}" r="2.5" fill="${l}" opacity=".8"/>`),e.body.push(`<rect x="${a+26}" y="${t+13+d*15}" width="${110+d%2*55}" height="5" rx="2.5" fill="${v}" opacity=".45"/>`),e.body.push(`<rect x="${a+26}" y="${t+21+d*15}" width="${72+d%3*30}" height="3" rx="1.5" fill="${w}" opacity=".6"/>`)}function $a(e,a,t){const o=t&&xt[t]||Me[a.kind]||Me.terminal,r=e.accent;e.body.push(`<ellipse cx="${me/2}" cy="${le/2}" rx="205" ry="190" fill="${r}" opacity=".055" filter="url(#${e.uid}-blur)"/>`),e.body.push(`<rect x="52" y="8" width="316" height="344" rx="27" fill="url(#${e.uid}-surface)" stroke="${r}55" stroke-width="1.4"/>`),e.body.push('<rect x="58" y="14" width="304" height="332" rx="21" fill="#05080f" stroke="rgba(255,255,255,.06)"/>'),e.body.push('<rect x="180" y="18" width="60" height="7" rx="3.5" fill="#02040b"/>'),e.body.push(i(68,35,"9:41",8,v,"start",700,n,.3)),e.body.push(i(352,35,"PHONE MAP",7.5,r,"end",800,n,.9)),e.body.push(i(68,52,o.kicker,8,r,"start",800,n,1.1)),e.body.push(i(68,69,o.title,18,ae,"start",800,H,.1)),e.body.push(`<circle cx="340" cy="62" r="11" fill="${r}18" stroke="${r}44"/>`),e.body.push(i(340,66,"◎",11,r,"middle",700,H)),Aa(e,64,84,292,78,o.preview),o.rows.forEach((s,l)=>{const d=170+l*42;e.body.push(p(64,d,292,34,"rgba(8,12,24,.62)","rgba(124,232,255,.1)",7)),e.body.push(`<rect x="64" y="${d+7}" width="2" height="20" rx="1" fill="${r}" opacity=".8"/>`),e.body.push(i(74,d+14,s.label,11.5,ae,"start",700,H,.1)),e.body.push(i(74,d+25,s.detail,9.2,v,"start",500,n,.05)),e.zones.push({key:`r${l}`,label:s.label,x:64,y:d,w:292,h:34})}),e.body.push('<line x1="64" y1="296" x2="356" y2="296" stroke="rgba(124,232,255,.1)"/>'),_e.forEach((s,l)=>{const d=64+(l+.5)*48.666666666666664,h=l===o.tab;h&&e.body.push(p(d-20,302,40,24,`${r}22`,`${r}66`,6)),e.body.push(i(d,312,["▤","⇅","◆","◫","⌘","⚙"][l],10,h?r:w,"middle",700,H)),e.body.push(i(d,324,s.toUpperCase(),6.5,h?ae:w,"middle",700,n,.2))}),e.zones.push({key:"tab",label:`${_e[o.tab]} tab`,x:64,y:298,w:292,h:38}),e.zones.unshift({key:"preview",label:"Screen",x:64,y:45,w:292,h:117})}function Ra(e,a){const t=e.accent,o=5,r=a.x-o,s=a.y-o,l=a.w+o*2,d=a.h+o*2,h=`${e.uid}-mask`;return`
    <defs>
      <mask id="${h}" maskUnits="userSpaceOnUse" x="0" y="0" width="${me}" height="${le}">
        <rect x="0" y="0" width="${me}" height="${le}" fill="#ffffff"/>
        <rect x="${r}" y="${s}" width="${l}" height="${d}" rx="9" fill="#000000"/>
      </mask>
    </defs>
    <rect x="0" y="0" width="${me}" height="${le}" fill="#02040b" opacity=".6" mask="url(#${h})"/>
    <rect x="${r}" y="${s}" width="${l}" height="${d}" rx="9" fill="${t}" fill-opacity=".07" class="gd-hl-fill"/>
    <rect x="${r}" y="${s}" width="${l}" height="${d}" rx="9" fill="none" stroke="${t}" stroke-width="1.5" stroke-dasharray="8 5" class="gd-hl"/>`}function Ca(e,a,t,o){const r=o&&xt[o]||Me[e.kind]||Me.terminal,s=wt(Array.from(e.kind).reduce((y,x)=>Math.imul(y,31)+x.charCodeAt(0)|0,2166136261)^2654435769),l={accent:a,uid:t,rnd:s,body:[],zones:[]};$a(l,e,o);const d=e.focus&&l.zones.some(y=>y.key===e.focus)?e.focus:"preview",h=l.zones.find(y=>y.key===d),c=h?Ra(l,h):"",u=_e[r.tab],b={preview:{role:r.caption,into:`${u} tab`,out:r.rows[0].label},r0:{role:r.rows[0].detail,into:r.kicker,out:r.rows[1].label},r1:{role:r.rows[1].detail,into:r.rows[0].label,out:r.rows[2].label},r2:{role:r.rows[2].detail,into:r.rows[1].label,out:`${u} tab`},tab:{role:`The ${u} tab is where this screen lives.`,into:"A tab tap",out:r.title}},m=l.zones.map(({key:y,label:x})=>({key:y,label:x}));return{svg:`<svg class="gd-scene-svg gd-scene-phone" viewBox="42 0 336 ${le}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${Qe(r.caption)}" preserveAspectRatio="xMidYMid meet">
    <defs>
      <linearGradient id="${t}-bg" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#0a1020"/><stop offset=".55" stop-color="#060a15"/><stop offset="1" stop-color="#04060e"/>
      </linearGradient>
      <linearGradient id="${t}-surface" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="rgba(13,19,36,.98)"/><stop offset="1" stop-color="rgba(6,9,18,.98)"/>
      </linearGradient>
      <radialGradient id="${t}-gold" cx=".35" cy=".25" r=".85">
        <stop stop-color="#fff6cf"/><stop offset=".42" stop-color="#ffd95c"/><stop offset="1" stop-color="#b8860b"/>
      </radialGradient>
      <linearGradient id="${t}-goldrow" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="rgba(255,212,59,.16)"/><stop offset="1" stop-color="rgba(255,212,59,.04)"/>
      </linearGradient>
      <filter id="${t}-blur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="12"/></filter>
      <pattern id="${t}-grid" width="26" height="26" patternUnits="userSpaceOnUse">
        <path d="M26 0 L0 0 0 26" fill="none" stroke="rgba(124,232,255,.045)" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="${me}" height="${le}" rx="14" fill="url(#${t}-bg)"/>
    <rect width="${me}" height="${le}" rx="14" fill="url(#${t}-grid)"/>
    ${l.body.join(`
`)}
    ${c}
    <rect x="1" y="1" width="${me-2}" height="${le-2}" rx="13.5" fill="none" stroke="${a}22"/>
  </svg>`,zones:m,focus:d,platform:"phone",caption:r.caption,details:b,title:r.title}}function Ia(e,a){const t=e.accent,o=6,r=a.x-o,s=a.y-o,l=a.w+o*2,d=a.h+o*2,h=`${e.uid}-mask`;return`
    <defs>
      <mask id="${h}" maskUnits="userSpaceOnUse" x="0" y="0" width="${se}" height="${ne}">
        <rect x="0" y="0" width="${se}" height="${ne}" fill="#ffffff"/>
        <rect x="${r}" y="${s}" width="${l}" height="${d}" rx="11" fill="#000000"/>
      </mask>
    </defs>
    <rect x="0" y="0" width="${se}" height="${ne}" fill="#02040b" opacity=".62" mask="url(#${h})"/>
    <rect x="${r}" y="${s}" width="${l}" height="${d}" rx="11" fill="${t}" fill-opacity=".06" class="gd-hl-fill"/>
    <rect x="${r}" y="${s}" width="${l}" height="${d}" rx="11" fill="none" stroke="${t}" stroke-width="1.6" stroke-dasharray="9 6" class="gd-hl"/>
    <g class="gd-pin">
      <circle cx="${r+13}" cy="${s+13}" r="9.5" fill="#04060d" opacity=".8"/>
      <circle cx="${r+13}" cy="${s+13}" r="8.5" fill="none" stroke="#f4fbff" stroke-width="1.6"/>
      <circle cx="${r+13}" cy="${s+13}" r="2.4" fill="${t}"/>
    </g>`}const st={terminal:ra,chart:oa,deck:ia,trading:sa,analysis:na,editor:la,visual:da,backtest:ha,optimizer:ca,ml:pa,regime:ua,sensitivity:wa,oakguard:ga,performance:ma,alerts:ba,synthetic:fa,news:ya,settings:va,advisor:xa,vp:ka,flow:Ta,keys:Ea,signals:Sa};let La=0;function nt(e,a,t="desktop",o){const r=`gd${++La}`;if(t==="phone")return Ca(e,a,r,o);const s=Array.from(e.kind).reduce((y,x)=>Math.imul(y,31)+x.charCodeAt(0)|0,2166136261),l=wt(s^2654435769),d={accent:a,uid:r,rnd:l,body:[],zones:[]};(st[e.kind]||st.terminal)(d,e);const c=d.zones.map(({key:y,label:x})=>({key:y,label:x})),u=e.focus&&d.zones.some(y=>y.key===e.focus)?e.focus:d.zones[0]?.key??"",b=d.zones.find(y=>y.key===u),m=b?Ia(d,b):"";return{svg:`<svg class="gd-scene-svg" viewBox="0 0 ${se} ${ne}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${Qe(e.caption||"Diagram")}" preserveAspectRatio="xMidYMid meet">
    <defs>
      <linearGradient id="${r}-bg" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#0a1020"/><stop offset=".55" stop-color="#060a15"/><stop offset="1" stop-color="#04060e"/>
      </linearGradient>
      <linearGradient id="${r}-surface" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="rgba(13,19,36,.98)"/><stop offset="1" stop-color="rgba(6,9,18,.98)"/>
      </linearGradient>
      <linearGradient id="${r}-area" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="${a}" stop-opacity=".35"/><stop offset="1" stop-color="${a}" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="${r}-bar" x1="0" y1="1" x2="0" y2="0">
        <stop stop-color="${a}" stop-opacity=".25"/><stop offset="1" stop-color="${a}" stop-opacity=".95"/>
      </linearGradient>
      <radialGradient id="${r}-gold" cx=".35" cy=".25" r=".85">
        <stop stop-color="#fff6cf"/><stop offset=".42" stop-color="#ffd95c"/><stop offset="1" stop-color="#b8860b"/>
      </radialGradient>
      <linearGradient id="${r}-goldrow" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="rgba(255,212,59,.16)"/><stop offset="1" stop-color="rgba(255,212,59,.04)"/>
      </linearGradient>
      <filter id="${r}-blur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="12"/></filter>
      <marker id="${r}-arrow" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6 Z" fill="${a}" opacity=".8"/>
      </marker>
      <pattern id="${r}-grid" width="26" height="26" patternUnits="userSpaceOnUse">
        <path d="M26 0 L0 0 0 26" fill="none" stroke="rgba(124,232,255,.045)" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="${se}" height="${ne}" rx="14" fill="url(#${r}-bg)"/>
    <rect width="${se}" height="${ne}" rx="14" fill="url(#${r}-grid)"/>
    <ellipse cx="150" cy="-10" rx="230" ry="120" fill="${a}" opacity=".07" filter="url(#${r}-blur)"/>
    <ellipse cx="${se-80}" cy="${ne+20}" rx="220" ry="130" fill="#b48cff" opacity=".06" filter="url(#${r}-blur)"/>
    ${d.body.join(`
`)}
    ${m}
    <rect x="1" y="1" width="${se-2}" height="${ne-2}" rx="13.5" fill="none" stroke="${a}22"/>
  </svg>`,zones:c,focus:u,platform:"desktop"}}const Da=["Start here","Trading","Build","Research","Intelligence","System"],Y=[...Xt,...Qt,...Jt,...Zt,...ea,...ta],Ma=new Map(Y.map(e=>[e.id,e]));function Ee(e){return Ma.get(e)}function Oa(e){return[e.title,e.kicker||"",e.lead||"",...e.bullets||[],...e.hints||[],...(e.steps||[]).map(a=>`${a.title} ${a.text}`),...(e.callouts||[]).map(a=>`${a.title} ${a.text}`),...e.table?[e.table.head.join(" "),...e.table.rows.flat()]:[],e.note?`${e.note.title} ${e.note.text}`:"",e.code?`${e.code.text} ${e.code.caption||""}`:""].join(" ").toLowerCase()}function Pa(e){const a=e.trim().toLowerCase();if(!a)return Y.map(r=>({topic:r,sections:[],sectionIds:[]}));const t=a.split(/\s+/).filter(Boolean),o=[];for(const r of Y){const s=`${r.title} ${r.short} ${r.tagline}`.toLowerCase(),l=`${r.summary} ${r.why} ${r.quick.join(" ")}`.toLowerCase(),d=r.sections.map(Oa),h=d.join(" ");let c=0,u=!0;for(const f of t){const y=s.includes(f),x=l.includes(f),E=h.includes(f);if(!y&&!x&&!E){u=!1;break}c+=y?8:x?3:1}if(!u)continue;const b=r.sections.map((f,y)=>{const x=d[y];let E=0;for(const L of t)x.includes(L)&&(E+=1),f.title.toLowerCase().includes(L)&&(E+=5);return{section:f,score:E}}).filter(f=>f.score>0).sort((f,y)=>y.score-f.score).slice(0,3),m=b.length?b.map(f=>f.section):r.sections.slice(0,1);o.push({hit:{topic:r,sections:m.map(f=>f.title),sectionIds:m.map(f=>f.id)},score:c+(s.includes(a)?6:0)+(r.title.toLowerCase().startsWith(t[0])?4:0)})}return o.sort((r,s)=>s.score-r.score).map(r=>r.hit)}const Na="dafe:guide-open-window",za={signals:{list:{role:"A row is one running instance with its own inputs, controls and outputs. Removing the row stops its markers; the script itself stays in the library.",into:"A script chosen from the Signal Models picker",out:"Named buy/sell outputs the chart draws and the Dashboard can read",topic:"active-signals",windowId:"signals",windowLabel:"Open Active Signal Models"},inputs:{role:"The only place a running instance’s numbers can change. Values belong to that instance, so editing here cannot rewrite the script or retune a second copy.",into:"The roster row you select",out:"Re-computed signals on the next bar, with the values saved to that model",topic:"model-inputs",windowId:"model-inputs",windowLabel:"Open Model Inputs"},dashboard:{role:"A read-out, never a control: it reports the selected instance’s regime, last signal, threshold levels and signal count without touching the model or the broker.",into:"The selected model’s output and its parameter levels",out:"One glance that says whether the model is working or merely present",topic:"dashboard",windowId:"dashboard",windowLabel:"Open the Dashboard"},guide:{role:"The gold coin in a window header is this manual, opened at that window’s chapter. It is the same document as Settings → Guide, not a tooltip.",into:"The header you clicked",out:"That window’s chapter, one click from the window itself",topic:"map"},chain:{role:"Roster, inputs and dashboard are one loop: a model that never reaches the dashboard is unverified, and a dashboard with no roster row is empty.",into:"An armed instance",out:"Evidence you can read, then retune and repeat",topic:"active-signals",windowLabel:"Open Active Signal Models",windowId:"signals"}},terminal:{chart:{role:"The only surface that is always on screen. Every other window either feeds it a series or reads one back out of it.",into:"Bars from the selected source, drawings, signal markers and the volume profile",out:"The picture every other window annotates or measures",topic:"chart"},rail:{role:"A tool rail, not an order rail: each control annotates the bars, and nothing on it can reach a broker.",into:"A chosen tool and the points you anchor",out:"Drawings held for this session, cleared when the symbol changes",topic:"drawing-rail",windowId:"draw",windowLabel:"Show the drawing rail"},trading:{role:"The only window allowed to turn a decision into an order, and its header says so: paper tickets, never live brokerage.",into:"A side, a size and an order type you confirm",out:"A position and fill record the Performance window can audit",topic:"trading",windowId:"trading",windowLabel:"Open the Trading panel"},news:{role:"Context, not a signal: headlines and sessions explain why a bar was violent, and never change a model’s output.",into:"Whatever the news source returned for this symbol",out:"A timestamped reason to check the chart rather than trust it",topic:"news",windowId:"news",windowLabel:"Open News & events"},deck:{role:"The one menu that knows about every other window. If a panel is open, the deck can toggle it; if it is closed, the deck reopens it.",into:"A click on ▤",out:"Any window in the terminal, plus a live registry of what is showing",topic:"deck",windowId:"deck",windowLabel:"Open the Control Deck"},advisor:{role:"A reviewer with the page context you already have. It can explain and draft a script, but nothing reaches the chart until you accept the preview — and no window of its can place an order.",into:"Your question and the current page context",out:"An explanation you can check against the chart",topic:"advisor",windowId:"advisor",windowLabel:"Open the Trade Advisor"}},chart:{price:{role:"The bars are the source of truth every overlay is measured against. A drawing, a signal or a profile that disagrees with them is the thing that is wrong.",into:"Bars from the selected source at the selected timeframe",out:"Prices every window quotes and every tool anchors to",topic:"chart"},regime:{role:"A classification strip, not a forecast: it names the state the model believes the bars are in and keeps the label honest when the state changes.",into:"The bar series and the regime model’s state count",out:"A named state the signal and research windows can condition on",topic:"regime",windowId:"regime-lab",windowLabel:"Open the Regime Lab"},signals:{role:"Markers are evidence of a rule firing on a finished bar. They are drawn from the armed instances, so an empty chart means no armed model, not a broken feed.",into:"Buy/sell output from the armed signal models",out:"A timestamped marker at the bar that produced it",topic:"active-signals",windowId:"signals",windowLabel:"Open Active Signal Models"},vp:{role:"A volume profile summarizes where trade concentrated. At its default lookback it describes the visible range, so panning changes it; a fixed lookback instead pins it to the last N bars.",into:"Volume and price from the profiled bars",out:"A distribution you can read as acceptance or rejection",topic:"vp",windowId:"vp",windowLabel:"Open Volume Profile & Bars settings"},status:{role:"The one line that says what you are looking at: brand, symbol, feed, bar type, timeframe and refresh state. It is the first thing to read when a number anywhere else looks impossible.",into:"The live session state (source, symbol, timeframe, auto-refresh)",out:"A provenance label every report in the terminal repeats",topic:"chart"}},backtest:{controls:{role:"The identity of the run: engine, data source, bar count, cost model and evaluation split. Every field here enters the manifest, so a result cannot be reproduced without remembering them.",into:"An engine, a data source and the cost/split choices",out:"A frozen configuration the run and its manifest both quote",topic:"backtest",windowId:"backtest",windowLabel:"Open Backtest Studio"},kpis:{role:"The summary line, not the verdict: return, drawdown, trades, win rate and profit factor describe this run on this sample — never the strategy’s future.",into:"Trades and marks from the selected split",out:"A first-pass reading you still have to qualify with costs and the hold-out",topic:"backtest",windowId:"backtest",windowLabel:"Open Backtest Studio"},equity:{role:"The path matters more than the endpoint. Depth of drawdown, time to recover, and whether returns arrive evenly or in bursts are what a single return figure hides.",into:"Per-bar equity from the simulated fills",out:"A shape you can compare with the buy-and-hold line",topic:"backtest",windowId:"backtest",windowLabel:"Open Backtest Studio"},split:{role:"The held-out boundary. Rules were chosen in-sample; out-of-sample is the first honest test, and a verdict that ignores the split is marketing.",into:"The chosen in-sample / out-of-sample proportions",out:"Two result sets that can be compared without retraining on the second",topic:"backtest",windowId:"backtest",windowLabel:"Open Backtest Studio"},costs:{role:"Commission, spread and slippage charged to every fill — the same cost model the paper broker uses, so a backtest fill is never cheaper than a paper fill.",into:"The cost settings and each simulated fill",out:"Net results that reconcile with the paper account",topic:"backtest",windowId:"backtest",windowLabel:"Open Backtest Studio"},manifest:{role:"A result you cannot re-open is an anecdote. The manifest freezes the inputs and the report carries the warnings that qualify the numbers.",into:"The configuration, the sample and the computed result",out:"A file a later run can be compared against instead of argued with",topic:"backtest",windowId:"backtest",windowLabel:"Open Backtest Studio"}},deck:{view:{role:"View controls change the picture only. They never touch the data, a model or a saved result.",into:"The current camera, pane layout and zoom",out:"The same bars, framed differently",topic:"chart"},signals:{role:"The research group: these rows open the windows that test an idea rather than the one that draws it.",into:"An idea you want to measure",out:"A backtest, an optimizer sweep, a regime study or a deployed model",topic:"workflow",windowId:"backtest",windowLabel:"Open Backtest Studio"},data:{role:"The feed policy for the whole terminal. Auto-refresh re-requests the newest bars on a timer; the status bar always names what answered.",into:"The selected symbol and timeframe",out:"A freshness guarantee you can read before trusting a number",topic:"deck"},performance:{role:"A rendering trade, not a data trade. Lower modes shed shadows, gradients and particles to keep the interaction smooth; no bar, signal or backtest result changes.",into:"The scene’s GPU budget",out:"The same information, drawn with fewer effects",topic:"deck"},appearance:{role:"The Scene Editor launcher. It targets the upper chart, the lower deck or both, and owns the shared light rig plus each pane’s geometry.",into:"The light, bloom, background and geometry of either pane",out:"A tuned scene that changes no value anywhere else",topic:"visual",windowId:"visual",windowLabel:"Open the Scene Editor"},windows:{role:"A live registry, not a static menu: each row is a real window with an ON/OFF state, which is how a closed panel comes back without a reload.",into:"Every closable window in this session",out:"A one-click restore that keeps the window’s results and scroll position",topic:"deck",windowId:"deck",windowLabel:"Open the Control Deck"}}};function R(e){return ye(e)}function kt(e,a=!1){return`<div class="gd-figure-slot" data-figure="${R(e)}" data-hero="${a?"1":"0"}"></div>`}function Ba(e,a){const t=[];if(t.push(`<section class="gd-section" id="${R(e.id)}" data-gd-section="${R(e.id)}">`),t.push('<div class="gd-sec-head">'),t.push(`<span class="gd-sec-num">${String(a+1).padStart(2,"0")}</span>`),e.kicker&&t.push(`<span class="gd-sec-kicker">${R(e.kicker)}</span>`),t.push(`<h2>${R(e.title)}</h2></div>`),e.lead&&t.push(`<p class="gd-lead">${R(e.lead)}</p>`),e.scene&&t.push(kt(e.id)),e.mount&&t.push(`<div class="gd-mount" data-gd-mount="${R(e.mount)}"></div>`),e.callouts?.length){t.push('<div class="gd-callouts">');for(const o of e.callouts)t.push(`<div class="gd-callout"><b class="n">${o.n}</b><div><strong>${R(o.title)}</strong><span>${R(o.text)}</span></div></div>`);t.push("</div>")}if(e.steps?.length&&(t.push('<div class="gd-steps">'),e.steps.forEach((o,r)=>{t.push(`<div class="gd-step"><span class="gd-step-n">${String(r+1).padStart(2,"0")}</span><div class="gd-step-copy"><strong>${R(o.title)}</strong><p>${R(o.text)}</p></div></div>`)}),t.push("</div>")),e.bullets?.length){t.push('<ul class="gd-bullets">');for(const o of e.bullets)t.push(`<li>${R(o)}</li>`);t.push("</ul>")}if(e.table){t.push('<div class="gd-table-wrap"><table class="gd-table"><thead><tr>');for(const o of e.table.head)t.push(`<th>${R(o)}</th>`);t.push("</tr></thead><tbody>");for(const o of e.table.rows){t.push("<tr>");for(const r of o)t.push(`<td>${R(r)}</td>`);t.push("</tr>")}t.push("</tbody></table></div>")}if(e.code&&(t.push('<div class="gd-code">'),t.push('<div class="gd-code-head"><span>OakScript</span><span>example</span></div>'),t.push(`<pre><code>${R(e.code.text)}</code></pre>`),e.code.caption&&t.push(`<div class="gd-code-cap">${R(e.code.caption)}</div>`),t.push("</div>")),e.hints?.length){t.push('<div class="gd-hints">');for(const o of e.hints)t.push(`<div class="gd-hint"><span>${R(o)}</span></div>`);t.push("</div>")}if(e.note){const o=e.note.kind==="tip"?"✦":e.note.kind==="warn"?"!":"i";t.push(`<div class="gd-note ${e.note.kind}"><span class="gd-note-icon">${o}</span><div><strong>${R(e.note.title)}</strong><p>${R(e.note.text)}</p></div></div>`)}return t.push("</section>"),t.join("")}function Fa(e,a={}){const t=[];if(t.push(`<article class="gd-article gd-topic" data-gd-topic="${R(e.id)}" style="--gd-accent:${R(e.accent)}">`),t.push('<header class="gd-hero">'),t.push('<div class="gd-hero-top">'),t.push(`<div class="gd-hero-glyph" aria-hidden="true">${R(e.glyph)}</div>`),t.push('<div class="gd-hero-copy">'),t.push(`<div class="gd-eyebrow">${R(e.group)}${a.position?` · ${R(a.position)}`:""}</div>`),t.push(`<h1>${R(e.title)}</h1>`),t.push(`<p class="gd-tagline">${R(e.tagline)}</p>`),t.push(`<p class="gd-summary">${R(e.summary)}</p>`),t.push("</div></div>"),e.quick.length){t.push('<div class="gd-chips">'),a.read&&t.push('<span class="gd-chip accent">✓ opened</span>');for(const o of e.quick)t.push(`<span class="gd-chip">${R(o)}</span>`);t.push("</div>")}if(t.push("</header>"),t.push(`<div class="gd-why"><b>Why it matters</b><p>${R(e.why)}</p></div>`),t.push(kt("__hero",!0)),e.sections.length>1&&(t.push('<nav class="gd-jump" aria-label="Chapters">'),e.sections.forEach((o,r)=>{t.push(`<button type="button" data-gd-jump="${R(o.id)}"><b>${String(r+1).padStart(2,"0")}</b>${R(o.title)}</button>`)}),t.push("</nav>")),e.sections.forEach((o,r)=>t.push(Ba(o,r))),t.push('<footer class="gd-topic-foot">'),e.cta&&!a.hideCta&&(t.push('<div class="gd-cta-row">'),t.push(`<button type="button" class="gd-cta" data-gd-open-window="${R(e.cta.windowId)}"${e.cta.panel?` data-gd-panel="${R(e.cta.panel)}"`:""}><span>◎</span>${R(e.cta.label)}</button>`),a.compact||t.push('<span class="gd-chip">The guide closes and reveals the window; reopen it from the gold i</span>'),t.push("</div>")),a.related?.length){t.push('<div class="gd-related"><div class="gd-related-label">Related guides</div><div class="gd-related-grid">');for(const o of a.related)t.push(`<button type="button" class="gd-related-card" data-gd-topic-link="${R(o.id)}" style="--rel:${R(o.accent)}"><span class="g">${R(o.glyph)}</span><span>${R(o.title)}</span></button>`);t.push("</div></div>")}return(a.prev||a.next)&&(t.push('<div class="gd-pager">'),a.prev?t.push(`<button type="button" class="prev" data-gd-topic-link="${R(a.prev.id)}"><small>← Previous</small><span>${R(a.prev.title)}</span></button>`):t.push('<span style="flex:1"></span>'),a.next&&t.push(`<button type="button" class="next" data-gd-topic-link="${R(a.next.id)}"><small>Next →</small><span>${R(a.next.title)}</span></button>`),t.push("</div>")),t.push("</footer></article>"),t.join("")}function Wa(e,a,t,o,r="desktop"){const s=document.createElement("figure");s.className=`gd-figure${t?" hero":""}`,s.style.setProperty("--gd-accent",a);const l=nt(e,a,r,o);s.dataset.platform=l.platform;let d=l.focus;const h=document.createElement("div");h.className="gd-scene",h.innerHTML=l.svg;const c=document.createElement("div");c.className="gd-scene-zones";const u=document.createElement("div");u.className="gd-zone-detail";const b=x=>l.details?.[x]??e.details?.[x]??za[e.kind]?.[x];function m(x){const E=b(x);if(!E){u.replaceChildren(),u.classList.remove("on");return}const L=l.zones.findIndex(oe=>oe.key===x),C=l.zones[L],P=E.topic?Ee(E.topic):void 0,M=String(L+1).padStart(2,"0"),W=String(l.zones.length).padStart(2,"0"),X=e.kind==="flow"||e.kind==="signals"&&["list","inputs","dashboard"].includes(x)?"stage":"zone",te=[];P&&P.id!==o&&te.push(`<button type="button" class="gd-zd-btn" data-gd-topic-link="${R(P.id)}"><span aria-hidden="true">${R(P.glyph)}</span>Read: ${R(P.title)}</button>`),E.windowId&&te.push(`<button type="button" class="gd-zd-btn reveal" data-gd-open-window="${R(E.windowId)}"><span aria-hidden="true">◎</span>${R(E.windowLabel||"Open the window")}</button>`),u.innerHTML=`
      <div class="gd-zd-head">
        <b>${R(C?.label||x)}</b>
        <span>${X} ${M} of ${W}</span>
      </div>
      <p class="gd-zd-role">${R(E.role)}</p>
      <div class="gd-zd-flow">
        <div><i>receives</i><span>${R(E.into)}</span></div>
        <div><i>hands on</i><span>${R(E.out)}</span></div>
      </div>
      ${te.length?`<div class="gd-zd-actions">${te.join("")}</div>`:""}`,u.classList.add("on")}const f=[];for(const x of l.zones){if(!b(x.key)){const L=document.createElement("span");L.className=`gd-zone static${x.key===d?" active":""}`,L.textContent=x.label,c.appendChild(L);continue}const E=document.createElement("button");E.type="button",E.className=`gd-zone${x.key===d?" active":""}`,E.textContent=x.label,E.title=`Select ${x.label} — what it receives, what it hands on, where to read it`,E.setAttribute("aria-pressed",x.key===d?"true":"false"),E.addEventListener("click",()=>{if(d!==x.key){d=x.key;const L=nt({...e,focus:d},a,r,o);h.innerHTML=L.svg,f.forEach(C=>{C.classList.remove("active"),C.setAttribute("aria-pressed","false")}),E.classList.add("active"),E.setAttribute("aria-pressed","true")}m(x.key)}),f.push(E),c.appendChild(E)}e.details?.[d]&&m(d),s.append(h,c,u);const y=l.caption??e.caption;if(y){const x=document.createElement("figcaption");x.className="gd-caption",x.textContent=y,s.appendChild(x)}return s}function Ga(e,a,t={}){e.querySelectorAll(".gd-figure-slot").forEach(o=>{const r=o.dataset.figure||"",s=o.dataset.hero==="1",l=r==="__hero"?a.scene:a.sections.find(d=>d.id===r)?.scene;if(!l){o.remove();return}o.replaceWith(Wa(l,a.accent,s,a.id,t.platform))})}const lt="dafe-guide-styles",Ha=`
  /* ── Gold info buttons ─────────────────────────────────────────────────
     One structure everywhere: an 18px invisible hit target holds a 10.8px
     glossy coin. This stylesheet owns every visual rule; window headers own
     only the layout. The !important walls protect the coin from ID-scoped
     header button/span rules (notably the VP settings panel). */
  .dafe-info-slot{
    display:inline-flex; align-items:center; justify-content:center; flex:0 0 auto;
    width:18px !important; min-width:18px !important; max-width:18px !important; height:18px !important;
    margin-left:auto; margin-right:4px; vertical-align:middle;
  }
  /* The drawing rail's tool tiles are 34×30, but its field guide stays the
     same compact 18px target. Keep that deliberate variant here, not in the
     app markup. */
  .dafe-info-slot--rail{
    display:flex; align-items:center; justify-content:center;
    /* The rail's tiles are 34×30; the coin keeps its 18px hit target and is
       centred inside that tile instead of hugging one edge. */
    width:34px !important; min-width:34px !important; max-width:34px !important;
    height:30px !important; margin:0 auto !important;
    border:1px solid rgba(255,212,59,0.26); border-radius:8px;
    background:rgba(255,212,59,0.05);
    transition:border-color .15s ease, background .15s ease, box-shadow .15s ease;
  }
  .dafe-info-slot--rail:hover{
    border-color:rgba(255,212,59,0.6); background:rgba(255,212,59,0.1);
    box-shadow:0 0 12px rgba(255,212,59,0.14);
  }
  .dafe-info-btn{
    position:relative; flex:0 0 auto; width:18px !important; height:18px !important;
    min-width:18px !important; max-width:18px !important; min-height:18px !important; max-height:18px !important;
    margin:0 !important; padding:0 !important; display:inline-flex; align-items:center; justify-content:center;
    border:0 !important; border-radius:50% !important; background:transparent !important; box-shadow:none !important;
    cursor:pointer; isolation:isolate; -webkit-tap-highlight-color:transparent;
  }
  .dafe-info-coin{
    position:relative; width:10.8px !important; height:10.8px !important;
    min-width:10.8px !important; max-width:10.8px !important; flex:0 0 10.8px !important;
    text-align:center; border-radius:50%;
    display:flex; align-items:center; justify-content:center;
    border:1px solid rgba(255,241,180,.85) !important;
    background:radial-gradient(circle at 34% 22%, #fffdf0 0%, #fff2a8 18%, #ffd95c 42%, #f0b91f 64%, #b07f08 88%, #7c5604 100%) !important;
    box-shadow:
      0 1px 0 rgba(96,64,2,.9),
      0 2px 5px rgba(0,0,0,.5),
      inset 0 1px 1px rgba(255,255,255,.95),
      inset 0 -2px 3px rgba(92,58,0,.5) !important;
    color:#2b1a00 !important;
    font-family:Georgia, 'Times New Roman', serif !important;
    font-style:italic !important; font-weight:700 !important; font-size:7.2px !important; line-height:1 !important;
    text-shadow:0 1px 0 rgba(255,255,255,.65), 0 -1px 0 rgba(120,80,0,.25) !important;
    transition:transform .16s ease, filter .16s ease, box-shadow .16s ease;
  }
  .dafe-info-coin::before{
    content:""; position:absolute; inset:1px; border-radius:50%; pointer-events:none;
    background:radial-gradient(circle at 30% 18%, rgba(255,255,255,.8), transparent 44%);
  }
  .dafe-info-glyph{
    position:relative; z-index:1; display:block; transform:translateY(-.5px); pointer-events:none;
    width:auto !important; min-width:0 !important; text-align:center;
    color:#2b1a00 !important; font:inherit !important; letter-spacing:0 !important; line-height:1 !important;
  }
  /* Settings → Display can hide the guide coins. One rule for every slot
     keeps this exhaustive: a coin in a new window header is covered the
     moment it is mounted. The three fixed surfaces (action bar, Control Deck,
     regime menu) opt out with data-guide-fixed and are not window chrome.
     Hiding the whole slot collapses its 18px target, so no gap is left
     behind; the DOM is untouched, so switching it back on restores each
     coin to the exact slot it was mounted in. */
  body.guide-buttons-off .dafe-info-slot:not([data-guide-fixed]){
    display:none !important;
  }
  .dafe-info-btn:hover .dafe-info-coin{
    transform:scale(1.12); filter:brightness(1.08) saturate(1.05);
    box-shadow:0 2px 0 rgba(96,64,2,.9), 0 4px 10px rgba(0,0,0,.5), 0 0 14px rgba(255,212,59,.55),
      inset 0 1px 1px rgba(255,255,255,.95), inset 0 -2px 3px rgba(92,58,0,.5);
  }
  .dafe-info-btn:active .dafe-info-coin{ transform:translateY(1px) scale(.98); }
  .dafe-info-btn:focus-visible{ outline:2px solid #ffd43b; outline-offset:2px; }

  /* ── Scrim + windows ───────────────────────────────────────── */
  .gd-scrim{
    position:fixed; inset:0; z-index:10101; display:none;
    background:radial-gradient(120% 90% at 50% 40%, rgba(3,6,14,.55), rgba(2,4,10,.82));
    backdrop-filter:blur(3px); -webkit-backdrop-filter:blur(3px);
    animation:gdFade .22s ease both;
  }
  .gd-scrim.on{ display:block; }
  /* A field guide is modal over a possibly long page (the synthetic lab). */
  body.gd-modal-open{ overflow:hidden !important; }

  .gd-window{
    position:fixed; z-index:10102; display:none; flex-direction:column; overflow:hidden;
    /* The article reflows on window resize, not just viewport resize. */
    container-type:inline-size;
    border-radius:16px;
    border:1px solid rgba(255,212,59,.26);
    color:#e8f1ff;
    font-family:Inter, 'Segoe UI', system-ui, sans-serif;
    background:
      radial-gradient(120% 80% at 6% 0%, rgba(255,212,59,.08), transparent 55%),
      radial-gradient(120% 90% at 100% 0%, rgba(124,232,255,.07), transparent 55%),
      radial-gradient(100% 80% at 50% 120%, rgba(180,140,255,.06), transparent 60%),
      repeating-linear-gradient(0deg, rgba(255,255,255,.012) 0 1px, transparent 1px 3px),
      linear-gradient(166deg, rgba(13,18,36,.99) 0%, rgba(5,7,16,.995) 62%, rgba(8,10,22,.995) 100%);
    box-shadow:
      0 34px 110px rgba(0,0,0,.8),
      0 0 70px rgba(255,212,59,.07),
      inset 0 1px 0 rgba(255,255,255,.07),
      inset 0 0 0 1px rgba(255,255,255,.02);
    backdrop-filter:blur(24px) saturate(1.2);
    -webkit-backdrop-filter:blur(24px) saturate(1.2);
  }
  .gd-window.on{ display:flex; }
  .gd-window::after{
    content:""; position:absolute; inset:0; border-radius:inherit; pointer-events:none; z-index:6;
    background:
      linear-gradient(#ffd43b,#ffd43b) left 12px top 12px/14px 1px no-repeat,
      linear-gradient(#ffd43b,#ffd43b) left 12px top 12px/1px 14px no-repeat,
      linear-gradient(#ffd43b,#ffd43b) right 12px top 12px/14px 1px no-repeat,
      linear-gradient(#ffd43b,#ffd43b) right 12px top 12px/1px 14px no-repeat,
      linear-gradient(#b48cff,#b48cff) left 12px bottom 12px/14px 1px no-repeat,
      linear-gradient(#b48cff,#b48cff) left 12px bottom 12px/1px 14px no-repeat,
      linear-gradient(#b48cff,#b48cff) right 12px bottom 12px/14px 1px no-repeat,
      linear-gradient(#b48cff,#b48cff) right 12px bottom 12px/1px 14px no-repeat;
    opacity:.55;
  }
  .gd-master{ left:50%; top:50%; transform:translate(-50%,-50%); width:min(1240px, 95vw); height:min(880px, 92vh); }
  .gd-info{ left:50%; top:50%; transform:translate(-50%,-50%); width:min(1020px, 94vw); height:min(830px, 90vh); }
  .gd-window.gd-full{ left:0; top:0; width:100vw; height:100vh; transform:none; border-radius:0; }
  .gd-window.gd-full::after{ display:none; }
  .gd-window.gd-full .window-grip{ display:none; }

  /* Real four-corner resize handles, matched to every other HUD window. */
  .gd-window .window-grip{ opacity:0; transition:opacity .22s ease; z-index:9; }
  .gd-window:hover .window-grip,
  .gd-window:focus-within .window-grip{ opacity:1; }
  .gd-window .window-grip::after{
    content:""; position:absolute; width:8px; height:8px; border-style:solid;
    border-color:rgba(255,255,255,.7); opacity:.55;
    transition:opacity .15s ease, border-color .15s ease, box-shadow .15s ease;
  }
  .gd-window .window-grip:hover::after{
    opacity:1; border-color:#bff4ff; box-shadow:0 0 8px rgba(124,232,255,.55);
  }
  .gd-window .window-grip--nw::after{ left:2px; top:2px; border-width:1px 0 0 1px; }
  .gd-window .window-grip--ne::after{ right:2px; top:2px; border-width:1px 1px 0 0; }
  .gd-window .window-grip--sw::after{ left:2px; bottom:2px; border-width:0 0 1px 1px; }
  .gd-window .window-grip--se::after{ right:2px; bottom:2px; border-width:0 1px 1px 0; }

  .gd-head{
    flex:0 0 auto; display:flex; align-items:center; justify-content:space-between; gap:12px;
    padding:12px 16px; cursor:move; user-select:none;
    position:relative; z-index:10; /* header buttons sit above the corner grips */
    background:linear-gradient(90deg, rgba(255,212,59,.10), rgba(180,140,255,.05) 48%, transparent 94%);
    border-bottom:1px solid rgba(255,212,59,.18);
  }
  .gd-brand{ display:flex; align-items:center; gap:11px; min-width:0; }
  .gd-mark{
    width:28.8px; height:28.8px; flex:0 0 auto; border-radius:50%;
    display:flex; align-items:center; justify-content:center;
    background:radial-gradient(circle at 34% 24%, #fffdf0, #ffed93 24%, #ffd43b 52%, #d7a011 78%, #8a5f04);
    box-shadow:0 2px 0 #6a4903, 0 4px 14px rgba(0,0,0,.5), 0 0 20px rgba(255,212,59,.35), inset 0 1px 2px rgba(255,255,255,.9), inset 0 -3px 6px rgba(90,58,0,.5);
    color:#2b1a00; font-family:Georgia,serif; font-style:italic; font-weight:700; font-size:18px;
    text-shadow:0 1px 0 rgba(255,255,255,.6);
  }
  .gd-mark.lg{ width:32.4px; height:32.4px; font-size:20.7px; }
  /* The mark is also the reset control. It keeps its exact coin size and
     never starts a drag (the header drag handler ignores buttons). */
  .gd-mark-btn{
    appearance:none; border:0; padding:0; cursor:pointer; flex:0 0 auto;
    transition:transform .16s ease, filter .16s ease, box-shadow .16s ease;
  }
  .gd-mark-btn:hover{ transform:translateY(-1px) scale(1.05); filter:brightness(1.06); }
  .gd-mark-btn:active{ transform:translateY(1px) scale(.98); }
  .gd-mark-btn:focus-visible{ outline:2px solid #ffd43b; outline-offset:3px; }
  .gd-brand-copy{ min-width:0; }
  .gd-brand-copy b{
    display:block; font:800 12px/1.1 ui-monospace, monospace; letter-spacing:.24em; color:#ffe9a6;
    text-shadow:0 0 16px rgba(255,212,59,.4);
  }
  .gd-brand-copy span{
    display:block; margin-top:3px; font:500 9px/1.2 ui-monospace, monospace; letter-spacing:.1em;
    color:rgba(210,224,245,.45); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
  }
  .gd-head-right{ display:flex; align-items:center; gap:6px; flex-shrink:0; }
  .gd-mode-pill{
    padding:4px 9px; border-radius:999px; border:1px solid rgba(255,212,59,.4);
    background:rgba(255,212,59,.1); color:#ffdf7e;
    font:700 8px/1 ui-monospace, monospace; letter-spacing:.16em; text-transform:uppercase;
    white-space:nowrap;
  }
  .gd-hbtn{
    width:26px; height:24px; display:flex; align-items:center; justify-content:center;
    border:1px solid rgba(255,255,255,.13); border-radius:6px; background:rgba(8,10,22,.55);
    color:rgba(220,235,255,.7); font-size:11px; line-height:1; cursor:pointer;
    transition:all .15s ease;
  }
  .gd-hbtn:hover{ color:#fff; border-color:rgba(255,212,59,.6); background:rgba(255,212,59,.12); box-shadow:0 0 14px rgba(255,212,59,.2); }
  .gd-hbtn.close:hover{ color:#ff8ba7; border-color:rgba(255,68,119,.6); background:rgba(255,68,119,.12); box-shadow:none; }

  .gd-shell{ flex:1 1 auto; min-height:0; display:flex; }

  /* ── Rail ──────────────────────────────────────────────────── */
  .gd-rail{
    flex:0 0 268px; width:268px; min-height:0; display:flex; flex-direction:column;
    border-right:1px solid rgba(124,232,255,.1);
    background:linear-gradient(180deg, rgba(9,13,27,.72), rgba(5,7,16,.5));
  }
  .gd-search{ padding:12px 12px 8px; position:relative; }
  .gd-search input{
    width:100%; padding:8px 30px 8px 11px; border-radius:8px;
    border:1px solid rgba(255,212,59,.2); background:rgba(4,7,15,.8);
    color:#eaf2ff; font:500 11px/1.2 Inter, system-ui, sans-serif; outline:none;
  }
  .gd-search input::placeholder{ color:rgba(180,204,235,.38); }
  .gd-search input:focus{ border-color:rgba(255,212,59,.65); box-shadow:0 0 14px rgba(255,212,59,.16); }
  .gd-search kbd{
    position:absolute; right:20px; top:20px; padding:1px 5px; border-radius:4px;
    border:1px solid rgba(255,255,255,.1); color:rgba(180,204,235,.4);
    font:600 8px/1.4 ui-monospace, monospace; background:rgba(255,255,255,.03);
  }
  .gd-search-count{
    padding:0 14px 7px; min-height:13px;
    font:600 8.5px/1.4 ui-monospace, monospace; letter-spacing:.04em;
    color:rgba(180,204,235,.45);
  }
  .gd-hit{ background:rgba(255,212,59,.2); color:#ffe9a6; border-radius:2px; padding:0 1px; }
  .gd-rail-list{ flex:1 1 auto; overflow-y:auto; padding:2px 8px 12px; scrollbar-width:thin; scrollbar-color:rgba(255,212,59,.25) transparent; }
  .gd-rail-list::-webkit-scrollbar{ width:6px; }
  .gd-rail-list::-webkit-scrollbar-thumb{ background:rgba(255,212,59,.22); border-radius:4px; }
  .gd-group-label{
    display:flex; align-items:center; gap:7px; margin:13px 6px 5px;
    font:800 8px/1 ui-monospace, monospace; letter-spacing:.18em; text-transform:uppercase;
    color:rgba(255,212,59,.55);
  }
  .gd-group-label::after{ content:""; flex:1; height:1px; background:linear-gradient(90deg, rgba(255,212,59,.2), transparent); }
  .gd-topic-btn{
    width:100%; display:flex; align-items:center; gap:9px; text-align:left;
    padding:6px 7px; margin-bottom:2px; border-radius:7px; cursor:pointer;
    border:1px solid transparent; background:transparent; color:rgba(220,235,255,.68);
    font:500 11px/1.25 Inter, system-ui, sans-serif; transition:all .14s ease;
  }
  .gd-topic-btn:hover{ background:rgba(124,232,255,.06); color:#fff; border-color:rgba(124,232,255,.16); }
  .gd-topic-btn.active{
    background:linear-gradient(90deg, rgba(255,212,59,.14), rgba(255,212,59,.03));
    border-color:rgba(255,212,59,.38); color:#fff;
  }
  .gd-topic-glyph{
    width:24px; height:24px; flex:0 0 auto; display:flex; align-items:center; justify-content:center;
    border-radius:6px; border:1px solid rgba(255,255,255,.09); background:rgba(8,12,24,.7);
    font-size:12px; color:var(--glyph, #7ce8ff);
  }
  .gd-topic-btn.active .gd-topic-glyph{ border-color:rgba(255,212,59,.45); background:rgba(255,212,59,.08); }
  .gd-topic-text{ flex:1; min-width:0; }
  .gd-topic-text b{ display:block; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .gd-topic-text small{ display:block; margin-top:1px; font:500 8px/1.2 ui-monospace, monospace; color:rgba(180,204,235,.35); letter-spacing:.04em; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }

  .gd-rail-foot{
    flex:0 0 auto; padding:9px 14px 11px; border-top:1px solid rgba(124,232,255,.08);
    font:600 8px/1.4 ui-monospace, monospace; color:rgba(180,204,235,.38);
    letter-spacing:.08em; display:flex; flex-direction:column; gap:7px;
  }
  .gd-rail-progress{ height:3px; border-radius:3px; background:rgba(255,255,255,.06); overflow:hidden; }
  .gd-rail-progress i{ display:block; height:100%; width:0%; background:linear-gradient(90deg,#ffd43b,#b48cff); box-shadow:0 0 10px rgba(255,212,59,.4); transition:width .3s ease; }
  .gd-empty{ padding:18px 10px; text-align:center; color:rgba(180,204,235,.4); font:500 10px/1.6 ui-monospace, monospace; }
  .gd-empty-hint{ margin-top:8px; color:rgba(180,204,235,.3); }
  .gd-empty-chips{ display:flex; flex-wrap:wrap; gap:5px; justify-content:center; margin-top:6px; }
  .gd-empty-chip{
    border:1px solid rgba(255,212,59,.28); background:rgba(255,212,59,.06);
    color:rgba(255,233,166,.82); border-radius:999px; padding:2px 8px; cursor:pointer;
    font:600 9px/1.5 Inter, system-ui, sans-serif;
  }
  .gd-empty-chip:hover{ background:rgba(255,212,59,.16); color:#fff; }

  /* ── Mounted interactive reference (OakScript docs) ─────────────── */
  .gd-mount{ margin:12px 0 4px; }
  .gd-osc{
    border:1px solid rgba(124,232,255,.16); border-radius:12px;
    background:rgba(9,12,24,.55); overflow:hidden;
  }
  .gd-osc-bar{
    display:flex; align-items:center; gap:10px; flex-wrap:wrap;
    padding:10px 12px; border-bottom:1px solid rgba(124,232,255,.12);
    background:rgba(124,232,255,.035);
  }
  .gd-osc-search{
    flex:1 1 220px; min-width:150px; padding:7px 10px;
    border:1px solid rgba(124,232,255,.22); border-radius:8px;
    background:rgba(6,9,18,.9); color:#e6f7ff; outline:none;
    font:500 12px/1.3 Inter, system-ui, sans-serif;
  }
  .gd-osc-search:focus{ border-color:rgba(124,232,255,.55); box-shadow:0 0 0 2px rgba(124,232,255,.12); }
  .gd-osc-count{
    font:700 9px/1.3 ui-monospace, monospace; letter-spacing:.08em;
    text-transform:uppercase; color:rgba(160,220,240,.55);
  }
  .gd-osc-nav{
    display:flex; gap:6px; overflow-x:auto; padding:8px 12px;
    border-bottom:1px solid rgba(124,232,255,.08); scrollbar-width:thin;
  }
  .gd-osc-chip{
    flex:0 0 auto; padding:3px 9px; border-radius:999px; cursor:pointer;
    border:1px solid rgba(124,232,255,.16); background:rgba(124,232,255,.06);
    color:rgba(210,240,255,.75);
    font:600 10px/1.4 Inter, system-ui, sans-serif;
  }
  .gd-osc-chip:hover{ background:rgba(124,232,255,.14); color:#fff; }
  .gd-osc-body{ max-height:min(58vh, 620px); overflow:auto; padding:4px 12px 10px; }
  .gd-osc-card{ padding:12px 2px; border-bottom:1px solid rgba(124,232,255,.07); }
  .gd-osc-card:last-child{ border-bottom:0; }
  .gd-osc-card-head{ display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:6px; }
  .gd-osc-card-head b{ color:#9fe9ff; font:700 12px/1.3 Inter, system-ui, sans-serif; }
  .gd-osc-copy{
    border:1px solid rgba(124,232,255,.2); border-radius:6px; cursor:pointer;
    background:transparent; color:rgba(200,235,250,.6); padding:2px 8px;
    font:600 9px/1.6 Inter, system-ui, sans-serif; letter-spacing:.06em; text-transform:uppercase;
  }
  .gd-osc-copy:hover{ color:#fff; border-color:rgba(124,232,255,.45); }
  .gd-osc-pre{
    margin:0; white-space:pre-wrap; word-break:break-word;
    color:rgba(214,236,248,.72);
    font:500 10.5px/1.65 ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .gd-osc-flash{ animation:gdOscFlash 1.3s ease; }
  @keyframes gdOscFlash{ 0%,100%{ background:transparent; } 20%{ background:rgba(124,232,255,.10); } }

  /* ── Main / content ────────────────────────────────────────── */
  .gd-main{ flex:1 1 auto; min-width:0; min-height:0; position:relative; display:flex; flex-direction:column; }
  .gd-progress{ position:absolute; left:0; right:0; top:0; height:2px; z-index:4; background:rgba(255,255,255,.04); }
  .gd-progress i{ display:block; height:100%; width:0; background:linear-gradient(90deg,#ffd43b,#7ce8ff,#b48cff); box-shadow:0 0 10px rgba(255,212,59,.4); transition:width .08s linear; }
  /* Topic changes snap to the top; only chapter jumps animate (scrollIntoView). */
  .gd-content{ flex:1 1 auto; overflow-y:auto; overscroll-behavior:contain; scroll-behavior:auto; scrollbar-width:thin; scrollbar-color:rgba(255,212,59,.25) transparent; }
  .gd-content::-webkit-scrollbar{ width:8px; }
  .gd-content::-webkit-scrollbar-thumb{ background:rgba(255,212,59,.2); border-radius:4px; }
  .gd-article{ max-width:1040px; margin:0 auto; padding:0 30px 46px; }

  .gd-hero{ position:relative; margin:18px 0 0; padding:24px 24px 20px; border-radius:14px; overflow:hidden;
    border:1px solid color-mix(in srgb, var(--gd-accent) 30%, transparent);
    background:
      radial-gradient(130% 180% at 0% 0%, color-mix(in srgb, var(--gd-accent) 16%, transparent), transparent 62%),
      radial-gradient(120% 160% at 100% 0%, rgba(180,140,255,.08), transparent 60%),
      linear-gradient(160deg, rgba(14,20,40,.9), rgba(6,9,18,.92));
  }
  .gd-hero::before{ content:""; position:absolute; right:-60px; top:-90px; width:300px; height:300px; border-radius:50%;
    background:var(--gd-accent); filter:blur(80px); opacity:.13; pointer-events:none; }
  .gd-hero::after{ content:""; position:absolute; left:24px; bottom:0; right:24px; height:1px;
    background:linear-gradient(90deg, var(--gd-accent), transparent 72%); opacity:.5; }
  .gd-hero-top{ display:flex; align-items:flex-start; gap:16px; position:relative; z-index:1; }
  .gd-hero-glyph{
    width:54px; height:54px; flex:0 0 auto; border-radius:14px; display:flex; align-items:center; justify-content:center;
    font-size:26px; color:var(--gd-accent);
    border:1px solid color-mix(in srgb, var(--gd-accent) 42%, transparent);
    background:linear-gradient(155deg, color-mix(in srgb, var(--gd-accent) 16%, transparent), rgba(5,8,17,.7));
    box-shadow:0 0 26px color-mix(in srgb, var(--gd-accent) 20%, transparent), inset 0 0 18px color-mix(in srgb, var(--gd-accent) 8%, transparent);
  }
  .gd-eyebrow{ font:800 8px/1 ui-monospace, monospace; letter-spacing:.22em; text-transform:uppercase; color:var(--gd-accent); opacity:.9; }
  .gd-hero h1{ margin:7px 0 0; font:700 clamp(22px, 2.4vw, 32px)/1.08 Inter, system-ui, sans-serif; letter-spacing:-.01em; color:#f4f8ff; }
  .gd-hero .gd-tagline{ margin:6px 0 0; font:500 10px/1.4 ui-monospace, monospace; letter-spacing:.12em; text-transform:uppercase; color:rgba(210,228,250,.5); }
  .gd-hero .gd-summary{ margin:11px 0 0; max-width:760px; font-size:13px; line-height:1.6; color:rgba(224,236,252,.8); }
  .gd-chips{ display:flex; flex-wrap:wrap; gap:6px; margin-top:14px; position:relative; z-index:1; }
  .gd-chip{
    padding:4px 9px; border-radius:999px; border:1px solid rgba(124,232,255,.16);
    background:rgba(124,232,255,.05); color:rgba(214,232,255,.66);
    font:600 8.5px/1.2 ui-monospace, monospace; letter-spacing:.05em;
  }
  .gd-chip.accent{ border-color:color-mix(in srgb, var(--gd-accent) 38%, transparent); color:var(--gd-accent); background:color-mix(in srgb, var(--gd-accent) 7%, transparent); }

  .gd-why{ display:flex; gap:14px; margin:16px 0 0; padding:13px 16px; border-radius:10px;
    border:1px solid rgba(255,212,59,.16); border-left:2px solid #ffd43b;
    background:linear-gradient(90deg, rgba(255,212,59,.07), rgba(255,212,59,.015)); }
  .gd-why b{ flex:0 0 auto; font:800 8px/1.5 ui-monospace, monospace; letter-spacing:.16em; color:#ffd43b; text-transform:uppercase; padding-top:1px; }
  .gd-why p{ margin:0; font-size:12px; line-height:1.6; color:rgba(238,232,210,.82); }

  .gd-jump{ position:sticky; top:0; z-index:5; display:flex; gap:5px; overflow-x:auto; scrollbar-width:none;
    padding:12px 0 8px; margin:2px 0 4px;
    background:linear-gradient(180deg, rgba(6,9,18,.97) 62%, rgba(6,9,18,0));
  }
  .gd-jump::-webkit-scrollbar{ display:none; }
  .gd-jump button{
    flex:0 0 auto; white-space:nowrap; padding:4px 9px; border-radius:999px; cursor:pointer;
    border:1px solid rgba(124,232,255,.14); background:rgba(8,12,24,.7);
    color:rgba(200,222,248,.55); font:600 8.5px/1.2 ui-monospace, monospace; letter-spacing:.04em;
    transition:all .14s ease;
  }
  .gd-jump button:hover{ color:#fff; border-color:rgba(255,212,59,.5); background:rgba(255,212,59,.08); }
  .gd-jump button b{ color:#ffd43b; font-weight:800; margin-right:4px; }

  /* ── Scenes ────────────────────────────────────────────────── */
  .gd-figure{ margin:14px 0 0; border-radius:12px; overflow:hidden; border:1px solid rgba(124,232,255,.14);
    background:linear-gradient(180deg, rgba(8,12,24,.95), rgba(4,7,14,.98));
    box-shadow:0 18px 44px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.035);
  }
  .gd-figure.hero{ margin-top:16px; border-color:color-mix(in srgb, var(--gd-accent) 24%, transparent); }
  .gd-scene{ position:relative; line-height:0; }
  .gd-scene-svg{ display:block; width:100%; height:auto; }
  .gd-scene-zones{ display:flex; flex-wrap:wrap; gap:5px; padding:9px 11px 3px; }
  .gd-zone{
    display:inline-flex; align-items:center; gap:5px; padding:4px 8px; border-radius:999px; cursor:pointer;
    border:1px solid rgba(124,232,255,.14); background:rgba(8,12,24,.65);
    color:rgba(200,224,255,.55); font:600 8px/1.2 ui-monospace, monospace; letter-spacing:.05em;
    transition:all .14s ease;
  }
  .gd-zone:hover{ color:#fff; border-color:rgba(255,255,255,.3); }
  .gd-zone.active{ color:#061019; background:var(--gd-accent); border-color:var(--gd-accent); box-shadow:0 0 12px color-mix(in srgb, var(--gd-accent) 45%, transparent); }
  /* A region with no contract is a legend entry: same mark, no affordance. */
  .gd-zone.static{ cursor:default; border-style:dashed; color:rgba(200,224,255,.42); }
  .gd-zone.static:hover{ color:rgba(200,224,255,.42); border-color:rgba(124,232,255,.14); }
  .gd-caption{ padding:8px 12px 11px; font:500 9px/1.5 ui-monospace, monospace; color:rgba(170,198,230,.45); }
  .gd-zone[aria-pressed="true"]{
    color:#061019; background:var(--gd-accent); border-color:var(--gd-accent);
    box-shadow:0 0 12px color-mix(in srgb, var(--gd-accent) 45%, transparent);
  }

  /* A selected chip paints the region's contract, not just its outline. The
     card is the action: it says what the stage receives, what it hands on, and
     links to the chapter and the window that own it. */
  .gd-zone-detail{
    display:none; margin:0 11px 12px; padding:11px 12px; border-radius:10px;
    border:1px solid color-mix(in srgb, var(--gd-accent) 24%, transparent);
    background:
      linear-gradient(160deg, color-mix(in srgb, var(--gd-accent) 8%, transparent), transparent 62%),
      rgba(6,9,18,.72);
  }
  .gd-zone-detail.on{ display:block; animation:gdDetailIn .16s ease-out; }
  @keyframes gdDetailIn{ from{ opacity:0; transform:translateY(-3px); } to{ opacity:1; transform:none; } }
  .gd-zd-head{ display:flex; align-items:center; gap:8px; padding-left:7px; border-left:2px solid color-mix(in srgb, var(--gd-accent) 55%, transparent); }
  .gd-zd-head b{ font:700 11px/1.3 Inter, system-ui, sans-serif; color:#eef5ff; }
  .gd-zd-head span{ margin-left:auto; font:600 8px/1 ui-monospace, monospace; letter-spacing:.08em; text-transform:uppercase; color:rgba(170,198,230,.4); }
  .gd-zd-role{ margin:8px 0 0; font-size:10.5px; line-height:1.6; color:rgba(206,224,246,.72); }
  .gd-zd-flow{ display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:9px; }
  .gd-zd-flow > div{
    padding:7px 9px; border-radius:7px; border:1px solid rgba(124,232,255,.1);
    background:rgba(255,255,255,.018);
  }
  .gd-zd-flow i{
    display:block; font:700 7.6px/1 ui-monospace, monospace; letter-spacing:.14em;
    text-transform:uppercase; color:color-mix(in srgb, var(--gd-accent) 70%, #9fb6d0); font-style:normal;
  }
  .gd-zd-flow span{ display:block; margin-top:5px; font-size:10px; line-height:1.5; color:rgba(198,216,240,.65); }
  .gd-zd-actions{ display:flex; flex-wrap:wrap; gap:6px; margin-top:10px; }
  .gd-zd-btn{
    display:inline-flex; align-items:center; gap:6px; padding:5px 9px; border-radius:6px; cursor:pointer;
    border:1px solid rgba(124,232,255,.18); background:rgba(8,12,24,.7);
    color:rgba(220,236,255,.8); font:600 9px/1.2 ui-monospace, monospace; letter-spacing:.02em;
    transition:border-color .14s ease, background .14s ease, color .14s ease;
  }
  .gd-zd-btn:hover{ color:#fff; border-color:rgba(255,255,255,.34); background:rgba(255,255,255,.05); }
  .gd-zd-btn.reveal{ border-color:color-mix(in srgb, var(--gd-accent) 34%, transparent); color:color-mix(in srgb, var(--gd-accent) 82%, #dcecff); }
  .gd-zd-btn.reveal:hover{ border-color:var(--gd-accent); background:color-mix(in srgb, var(--gd-accent) 10%, transparent); }
  @container (max-width: 520px){ .gd-zd-flow{ grid-template-columns:1fr; } }

  .gd-scene-svg .gd-hl{ animation:gdMarch 2.6s linear infinite; }
  .gd-scene-svg .gd-hl-fill{ fill-opacity:.06; animation:gdBreathe 3.4s ease-in-out infinite; transform-origin:center; }
  .gd-scene-svg .gd-pin{ animation:gdFloat 3.2s ease-in-out infinite; }
  .gd-scene-svg .gd-line{ stroke-dasharray:900; stroke-dashoffset:900; animation:gdDraw 1.8s ease forwards; }
  .gd-scene-svg .gd-caret{ animation:gdBlink 1.1s steps(1) infinite; }
  @keyframes gdMarch{ to{ stroke-dashoffset:-30; } }
  @keyframes gdBreathe{ 0%,100%{ fill-opacity:.05; } 50%{ fill-opacity:.15; } }
  @keyframes gdFloat{ 0%,100%{ transform:translateY(0); } 50%{ transform:translateY(-2.5px); } }
  @keyframes gdDraw{ to{ stroke-dashoffset:0; } }
  @keyframes gdBlink{ 50%{ opacity:0; } }
  @keyframes gdFade{ from{ opacity:0; } to{ opacity:1; } }

  /* ── Sections ──────────────────────────────────────────────── */
  .gd-section{ padding:22px 0 4px; border-top:1px solid rgba(124,232,255,.075); margin-top:18px; scroll-margin-top:54px; }
  .gd-section:first-of-type{ border-top:none; }
  .gd-sec-head{ display:flex; align-items:baseline; gap:10px; flex-wrap:wrap; }
  .gd-sec-num{ font:800 9px/1 ui-monospace, monospace; color:var(--gd-accent); letter-spacing:.12em; opacity:.85; }
  .gd-sec-kicker{ font:700 8px/1 ui-monospace, monospace; letter-spacing:.18em; text-transform:uppercase; color:rgba(190,212,240,.4); }
  .gd-sec-head h2{ margin:0; flex:1 1 100%; font:650 18px/1.2 Inter, system-ui, sans-serif; color:#edf5ff; letter-spacing:-.005em; }
  .gd-lead{ margin:9px 0 0; font-size:12.5px; line-height:1.65; color:rgba(214,230,248,.72); max-width:860px; }

  .gd-callouts{ display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:8px; margin-top:13px; }
  .gd-callout{ display:flex; gap:9px; padding:10px 11px; border-radius:8px;
    border:1px solid rgba(124,232,255,.1); background:linear-gradient(150deg, rgba(16,23,44,.75), rgba(6,9,18,.7));
  }
  .gd-callout b.n{ flex:0 0 auto; width:20px; height:20px; border-radius:6px; display:flex; align-items:center; justify-content:center;
    border:1px solid color-mix(in srgb, var(--gd-accent) 38%, transparent);
    background:color-mix(in srgb, var(--gd-accent) 10%, transparent);
    color:var(--gd-accent); font:800 9px/1 ui-monospace, monospace;
  }
  .gd-callout strong{ display:block; font:650 11px/1.3 Inter, system-ui, sans-serif; color:#eaf3ff; }
  .gd-callout span{ display:block; margin-top:3px; font-size:10.5px; line-height:1.55; color:rgba(190,212,238,.6); }

  .gd-steps{ margin-top:14px; display:flex; flex-direction:column; gap:0; }
  .gd-step{ position:relative; display:flex; gap:12px; padding:0 0 14px 0; }
  .gd-step:not(:last-child)::before{ content:""; position:absolute; left:13px; top:27px; bottom:-1px; width:1px;
    background:linear-gradient(180deg, color-mix(in srgb, var(--gd-accent) 40%, transparent), rgba(124,232,255,.06)); }
  .gd-step-n{ flex:0 0 auto; width:27px; height:27px; border-radius:50%; display:flex; align-items:center; justify-content:center;
    border:1px solid color-mix(in srgb, var(--gd-accent) 45%, transparent);
    background:radial-gradient(circle at 40% 30%, color-mix(in srgb, var(--gd-accent) 18%, transparent), rgba(6,9,18,.9));
    color:var(--gd-accent); font:800 9px/1 ui-monospace, monospace; box-shadow:0 0 12px color-mix(in srgb, var(--gd-accent) 12%, transparent);
  }
  .gd-step-copy{ padding-top:3px; min-width:0; }
  .gd-step-copy strong{ display:block; font:650 12px/1.3 Inter, system-ui, sans-serif; color:#eaf3ff; }
  .gd-step-copy p{ margin:3px 0 0; font-size:11.5px; line-height:1.6; color:rgba(196,216,240,.62); }

  .gd-bullets{ margin:12px 0 0; padding:0; list-style:none; display:grid; gap:7px; }
  .gd-bullets li{ position:relative; padding-left:17px; font-size:12px; line-height:1.62; color:rgba(208,226,246,.72); }
  .gd-bullets li::before{ content:""; position:absolute; left:2px; top:7px; width:6px; height:6px;
    transform:rotate(45deg); background:color-mix(in srgb, var(--gd-accent) 65%, transparent);
    box-shadow:0 0 8px color-mix(in srgb, var(--gd-accent) 30%, transparent);
  }

  .gd-hints{ margin-top:14px; display:grid; gap:7px; }
  .gd-hint{ display:flex; gap:9px; padding:9px 11px; border-radius:7px;
    border:1px dashed rgba(255,212,59,.22); background:rgba(255,212,59,.04);
    font-size:11px; line-height:1.55; color:rgba(240,230,200,.72);
  }
  .gd-hint::before{ content:"✦"; flex:0 0 auto; color:#ffd43b; font-size:11px; line-height:1.4; }

  .gd-note{ display:flex; gap:11px; margin-top:14px; padding:11px 13px; border-radius:8px; border:1px solid; }
  .gd-note .gd-note-icon{ flex:0 0 auto; width:21px; height:21px; border-radius:6px; display:flex; align-items:center; justify-content:center; font-size:11px; font-weight:800; }
  .gd-note strong{ display:block; font:700 10px/1.3 ui-monospace, monospace; letter-spacing:.1em; text-transform:uppercase; }
  .gd-note p{ margin:3px 0 0; font-size:11.5px; line-height:1.6; color:rgba(214,230,248,.7); }
  .gd-note.tip{ border-color:rgba(45,255,179,.22); background:rgba(45,255,179,.05); }
  .gd-note.tip .gd-note-icon{ background:rgba(45,255,179,.14); color:#2dffb3; }
  .gd-note.tip strong{ color:#7cffd8; }
  .gd-note.warn{ border-color:rgba(255,184,100,.26); background:rgba(255,184,100,.05); }
  .gd-note.warn .gd-note-icon{ background:rgba(255,184,100,.15); color:#ffc46b; }
  .gd-note.warn strong{ color:#ffd39a; }
  .gd-note.info{ border-color:rgba(124,232,255,.2); background:rgba(124,232,255,.04); }
  .gd-note.info .gd-note-icon{ background:rgba(124,232,255,.13); color:#7ce8ff; }
  .gd-note.info strong{ color:#a9e8ff; }

  .gd-table-wrap{ margin-top:14px; overflow:auto; border-radius:9px; border:1px solid rgba(124,232,255,.12); max-height:430px; }
  .gd-table{ width:100%; border-collapse:collapse; font:500 10.5px/1.5 ui-monospace, monospace; }
  .gd-table th{ position:sticky; top:0; z-index:1; text-align:left; padding:8px 10px;
    background:rgba(9,13,26,.98); color:rgba(255,212,59,.72);
    font:800 8px/1.4 ui-monospace, monospace; letter-spacing:.12em; text-transform:uppercase;
    border-bottom:1px solid rgba(255,212,59,.18); white-space:nowrap;
  }
  .gd-table td{ padding:7px 10px; border-bottom:1px solid rgba(124,232,255,.06); color:rgba(206,224,246,.7); vertical-align:top; }
  .gd-table tr:last-child td{ border-bottom:none; }
  .gd-table tr:hover td{ background:rgba(124,232,255,.035); color:#eaf4ff; }

  .gd-code{ margin-top:14px; border-radius:9px; overflow:hidden; border:1px solid rgba(180,140,255,.2); background:rgba(4,7,16,.9); }
  .gd-code-head{ display:flex; align-items:center; justify-content:space-between; gap:8px; padding:6px 10px;
    background:rgba(180,140,255,.08); border-bottom:1px solid rgba(180,140,255,.14);
    font:800 8px/1 ui-monospace, monospace; letter-spacing:.14em; color:rgba(216,188,255,.72); text-transform:uppercase;
  }
  .gd-code pre{ margin:0; padding:12px 14px; overflow-x:auto; font:500 11px/1.65 ui-monospace, monospace; color:#cfe3ff; }
  .gd-code .gd-code-cap{ padding:7px 11px 9px; font:500 9px/1.5 ui-monospace, monospace; color:rgba(180,204,235,.42); border-top:1px solid rgba(255,255,255,.04); }

  /* ── Footer ────────────────────────────────────────────────── */
  .gd-topic-foot{ margin-top:26px; padding-top:18px; border-top:1px solid rgba(124,232,255,.1); }
  .gd-cta-row{ display:flex; flex-wrap:wrap; gap:8px; align-items:center; }
  .gd-cta{
    display:inline-flex; align-items:center; gap:7px; padding:8px 13px; border-radius:7px; cursor:pointer;
    border:1px solid color-mix(in srgb, var(--gd-accent) 45%, transparent);
    background:linear-gradient(135deg, color-mix(in srgb, var(--gd-accent) 16%, transparent), rgba(8,12,24,.7));
    color:var(--gd-accent); font:700 9px/1.2 ui-monospace, monospace; letter-spacing:.1em; text-transform:uppercase;
    transition:all .15s ease;
  }
  .gd-cta:hover{ color:#fff; box-shadow:0 0 18px color-mix(in srgb, var(--gd-accent) 24%, transparent); transform:translateY(-1px); }
  .gd-cta.ghost{ border-color:rgba(124,232,255,.2); background:rgba(8,12,24,.5); color:rgba(200,224,250,.6); }
  .gd-pager{ display:flex; align-items:stretch; gap:8px; margin-top:16px; }
  .gd-pager button{
    flex:1; display:flex; flex-direction:column; gap:3px; text-align:left; padding:9px 11px; border-radius:8px; cursor:pointer;
    border:1px solid rgba(124,232,255,.12); background:rgba(8,12,24,.55); color:rgba(200,224,248,.6);
    font:500 10px/1.35 Inter, system-ui, sans-serif; transition:all .14s ease;
  }
  .gd-pager button:hover{ border-color:rgba(255,212,59,.4); background:rgba(255,212,59,.05); color:#fff; }
  .gd-pager button small{ font:700 7.5px/1 ui-monospace, monospace; letter-spacing:.16em; color:rgba(255,212,59,.55); text-transform:uppercase; }
  .gd-pager button.next{ text-align:right; align-items:flex-end; }
  .gd-related{ margin-top:18px; }
  .gd-related-label{ font:800 8px/1 ui-monospace, monospace; letter-spacing:.18em; text-transform:uppercase; color:rgba(180,204,235,.4); margin-bottom:7px; }
  .gd-related-grid{ display:grid; grid-template-columns:repeat(auto-fit, minmax(180px,1fr)); gap:7px; }
  .gd-related-card{ display:flex; align-items:center; gap:9px; padding:9px 10px; border-radius:7px; cursor:pointer;
    border:1px solid rgba(124,232,255,.1); background:rgba(8,12,24,.55); color:rgba(220,235,255,.7);
    font:500 10.5px/1.3 Inter, system-ui, sans-serif; text-align:left; transition:all .14s ease;
  }
  .gd-related-card:hover{ border-color:color-mix(in srgb, var(--rel) 55%, transparent); background:rgba(124,232,255,.05); color:#fff; }
  .gd-related-card .g{ width:24px; height:24px; display:flex; align-items:center; justify-content:center; border-radius:6px;
    border:1px solid rgba(255,255,255,.09); color:var(--rel, #7ce8ff); font-size:12px; flex:0 0 auto; }

  /* ── Info-mode specifics ───────────────────────────────────── */

  .gd-info .gd-article{ padding:0 26px 40px; }
  .gd-info .gd-hero{ margin-top:16px; padding:20px 20px 16px; }
  .gd-info .gd-hero h1{ font-size:clamp(21px, 2.6vw, 28px); }
  .gd-info .gd-hero-glyph{ width:46px; height:46px; font-size:22px; }
  .gd-info-bar{
    flex:0 0 auto; display:flex; align-items:center; gap:8px; padding:7px 16px;
    border-bottom:1px solid rgba(124,232,255,.08); background:rgba(5,8,17,.55);
    font:600 8.5px/1.3 ui-monospace, monospace; letter-spacing:.09em; color:rgba(180,204,235,.4);
    white-space:nowrap; overflow:hidden;
  }
  .gd-info-bar b{ color:rgba(255,212,59,.8); font-weight:700; }
  .gd-info-bar .sep{ color:rgba(255,255,255,.15); }
  .gd-info-bar .gd-info-topic{ color:rgba(220,235,255,.7); overflow:hidden; text-overflow:ellipsis; }

  .gd-read-badge{ display:inline-flex; align-items:center; gap:5px; font:700 8px/1.2 ui-monospace, monospace; letter-spacing:.08em; color:rgba(45,255,179,.75); }
  .gd-read-badge::before{ content:""; width:5px; height:5px; border-radius:50%; background:#2dffb3; box-shadow:0 0 8px rgba(45,255,179,.7); }

  /* ── Responsive / reduced motion ───────────────────────────── */
  /* Window-aware reflow: resize the guide and the rail/content adapt even on
     a wide monitor. */
  @container (max-width: 980px){
    .gd-rail{ flex-basis:228px; width:228px; }
    .gd-mode-pill{ display:none; }
  }
  @container (max-width: 720px){
    .gd-shell{ flex-direction:column; }
    .gd-rail{
      flex:0 0 auto; width:100%; max-height:180px; border-right:none;
      border-bottom:1px solid rgba(124,232,255,.1);
    }
    .gd-rail-list{ display:flex; flex-wrap:wrap; gap:3px; align-content:flex-start; }
    .gd-group-label{ flex:1 1 100%; }
    .gd-topic-btn{ width:auto; flex:0 0 auto; }
    .gd-topic-text small{ display:none; }
    .gd-rail-foot{ display:none; }
    .gd-head{ padding:10px 12px; gap:8px; }
    .gd-brand-copy span{ display:none; }
    .gd-info-bar{ display:none; }
    .gd-article{ padding:0 16px 32px; }
    .gd-hero{ padding:18px 16px 15px; }
  }
  @media (max-width: 760px){
    .gd-master{ width:98vw; height:94vh; }
    .gd-info{ width:97vw; height:92vh; }
    .gd-shell{ flex-direction:column; }
    .gd-rail{ flex:0 0 auto; width:100%; max-height:190px; border-right:none; border-bottom:1px solid rgba(124,232,255,.1); }
    .gd-rail-list{ display:flex; flex-wrap:wrap; gap:3px; align-content:flex-start; }
    .gd-group-label{ flex:1 1 100%; }
    .gd-topic-btn{ width:auto; flex:0 0 auto; }
    .gd-topic-text small{ display:none; }
    .gd-rail-foot{ display:none; }
    .gd-article{ padding:0 16px 32px; }
    .gd-hero{ padding:16px; }
    .gd-hero-top{ gap:12px; }
    .gd-why{ flex-direction:column; gap:5px; }
  }
  @media (prefers-reduced-motion: reduce){
    .gd-scene-svg .gd-hl, .gd-scene-svg .gd-hl-fill, .gd-scene-svg .gd-pin,
    .gd-scene-svg .gd-line, .gd-scene-svg .gd-caret, .gd-scrim{ animation:none !important; }
    .gd-content{ scroll-behavior:auto; }
  }
`;function Ua(){return[{title:"Overview",content:`OakScript is the DAFE Charts signal analysis model scripting language — a PineScript-inspired
bar-by-bar execution engine that computes technical signal analysis models and renders them on
the chart in both 2D and 3D.

KEY PRINCIPLES:
- Your script runs once for every bar in the dataset, oldest bar first
- Built-in variables (close, open, high, low, volume, time, bar_index)
  are automatically set to the current bar's values before each execution
- var variables persist their value from one bar to the next
- varip variables persist across full script recalculations
- All plot calls (plot, plotshape, hline, plot3d, etc.) are collected
  during execution and rendered together on the final chart`},{title:"Comments",content:`// Single-line comment — everything after // on the line is ignored

/* Multi-line
   comment — C-style block comments */

Use comments to document your signal analysis model logic. The Trade Advisor agent can
read your comments to understand intent when fixing or enhancing code.`},{title:"Literals & Data Types",content:`Numbers:   42, 3.14, -7, 100.0
Strings:   "hello", 'hello'  (single or double quotes — MUST be quoted)
Booleans:  true, false
Nil:       null, nil
Arrays:    [1, 2, 3], ["a", "b", "c"]

Falsy values (treated as false in conditions):
  null, nil, 0, NaN, "" (empty string)
Everything else is truthy.

CRITICAL: String arguments in function calls MUST be quoted.
  Correct:   plot3d(v, "RSI", "surface", "#b48cff", "separate")
  Wrong:     plot3d(v, RSI, surface, #b48cff, separate)  ← SYNTAX ERROR`},{title:"Variables & Assignment",content:`Assignment (declare or reassign):
    x = 10
    name = "AAPL"

Reassignment operator (required when changing a value from outer scope):
    x := x + 1     // reassign with :=
    x = x + 1      // also valid

Persistent variable — survives across bars, but RESETS when script is reloaded:
    var total = 0.0
    total := total + close

Varip variable — survives across bars AND full recalculations:
    varip counter = 0
    counter := counter + 1

Use var for state that resets when you change inputs.
Use varip for state that must survive input changes (rare).

Built-in variables (read-only, set per bar):
    close       — current bar's closing price
    open        — current bar's opening price
    high        — current bar's high price
    low         — current bar's low price
    volume      — current bar's trading volume
    time        — current bar's timestamp (unix milliseconds)
    bar_index   — current bar index (0 = first bar in dataset)
    barstate    — object: { isnew, isrealtime, isconfirmed }`},{title:"Operators",content:`Arithmetic:   +  -  *  /  %
Comparison:  ==  !=  <  >  <=  >=  =>  (use == not = in conditions!)
Logical:     and  or  not  !
Unary:       -  !

Ternary (conditional) — cond ? valueIfTrue : valueIfFalse
  Evaluated every bar. The KEY to dynamic, data-driven signal analysis models:
    trend = close > ema(close,50) ? 1 : -1
    col   = rsi(close,14) > 70 ? "#ff4477" : "#22cc88"
  Ternaries nest (right-associative):
    zone = r > 70 ? "#ff4477" : r < 30 ? "#22cc88" : "#888888"

String concatenation:
    "Hello " + "World"    → "Hello World"
    "Price: " + tostring(close)`},{title:"Control Flow",content:`Both block styles below are valid OakScript syntax. Braces are the
SAFER choice for any block with more than one statement — use them whenever
in doubt, especially for nested if/while/for or loop bodies.

Brace blocks (recommended for multi-statement bodies):
    if condition {
        statement1
        statement2
    } else {
        statement3
    }

    while condition {
        statement1
        statement2
    }

Indentation blocks (PineScript style, single line or simple bodies):
    if condition
        statement

    if condition
        statement1
        statement2
    else
        statement3

    if condition
        action1
    else if otherCondition
        action2
    else
        action3

For loop:
    for i = 0 to 10
        statement

    for i = 0 to 10 by 2        // step by 2

    for i = 10 downto 0          // count down

    for (var i = 0; i < 10; i = i + 1)   // C-style

While loop:
    while condition
        statement

Loop control:  break   continue

CRITICAL — indentation-block rule: every statement in a brace-less block
must start at the EXACT SAME column as the block's first statement. The
block ends at the first line that dedents to a shallower column. Mixing
tab/space indentation, or indenting two statements of the same block
differently, silently breaks the block boundary — a later statement (e.g. a
loop counter's increment/decrement) can end up OUTSIDE the loop it was meant
to be part of, which can produce an infinite loop. When a block has more
than one statement, or contains nested if/while/for, prefer { } braces —
they have no indentation requirement and cannot misparse this way.`},{title:"Arrays — Complete Reference",content:`Arrays are the foundation of advanced signal analysis model logic — order queues, scale-in
levels, performance histories, adaptive metrics, and state machines all use arrays.

═══════════════════════════════════════════════════════════════════
ARRAY CREATION
═══════════════════════════════════════════════════════════════════

    arr = []                // empty array literal
    arr = [1, 2, 3]         // literal with values
    arr = array(10)         // pre-allocate size 10 (sparse)

═══════════════════════════════════════════════════════════════════
CORE OPERATIONS (PineScript-compatible)
═══════════════════════════════════════════════════════════════════

    array.get(arr, i)       — get element at index i
    array.set(arr, i, val)  — set element at index i
    array.push(arr, val)    — append value to end
    array.pop(arr)          — remove & return last element (LIFO)
    array.shift(arr)        — remove & return first element (FIFO)
    array.size(arr)         — number of elements

    Index shortcut:
    value = arr[0]          — same as array.get(arr, 0)
    arr[0] = 42             — same as array.set(arr, 0, 42)

═══════════════════════════════════════════════════════════════════
QUEUE & ORDER MANAGEMENT
═══════════════════════════════════════════════════════════════════

    array.unshift(arr, val) — insert at beginning
    array.remove(arr, i)    — remove element at index i
    array.insert(arr, i, v) — insert value v at index i
    array.clear(arr)        — remove all elements

    FIFO queue pattern (pending orders):
    if condition
        array.push(que, id)     // enqueue
    if fillCondition
        id = array.shift(que)   // dequeue

    LIFO stack pattern (recent values):
    array.push(stack, price)
    if someCondition
        last = array.pop(stack)

═══════════════════════════════════════════════════════════════════
SEARCH & INSPECTION
═══════════════════════════════════════════════════════════════════

    array.includes(arr, val) — true if val exists in arr
    array.indexOf(arr, val)  — first index of val, or -1
    array.head(arr, n)       — first n elements
    array.tail(arr, n)       — last n elements

═══════════════════════════════════════════════════════════════════
TRANSFORMATION
═══════════════════════════════════════════════════════════════════

    array.slice(arr, from, to)  — extract sub-array [from, to)
    array.copy(arr)             — shallow copy
    array.reverse(arr)          — reverse in place
    array.sort(arr, "asc")      — sort ascending (default)
    array.sort(arr, "desc")     — sort descending
    array.fill(arr, val)        — fill all with val
    array.fill(arr, val, 2, 5)  — fill indices 2..4 with val
    array.join(arr, ",")        — join elements into string

═══════════════════════════════════════════════════════════════════
STATISTICAL (numeric arrays)
═══════════════════════════════════════════════════════════════════

    array.sum(arr)           — sum of all numeric elements
    array.avg(arr)           — arithmetic mean
    array.min(arr)           — minimum value
    array.max(arr)           — maximum value
    array.median(arr)        — median value
    array.stdev(arr)         — population standard deviation
    array.percentile(arr, p) — p-th percentile (0-100)

═══════════════════════════════════════════════════════════════════
GENERATION
═══════════════════════════════════════════════════════════════════

    array.range(start, end, step?) — arithmetic progression
    array.range(0, 10)        → [0,1,2,3,4,5,6,7,8,9,10]
    array.range(0, 10, 2)     → [0,2,4,6,8,10]
    array.range(10, 0)        → [10,9,8,7,6,5,4,3,2,1,0]

═══════════════════════════════════════════════════════════════════
INDEX ACCESS
═══════════════════════════════════════════════════════════════════

    arr[0]     — first element
    arr[size-1] — last element
    arr[size]  — nil (out of bounds returns null)

═══════════════════════════════════════════════════════════════════
ADVANCED PATTERNS
═══════════════════════════════════════════════════════════════════

── 1. Capped FIFO Queue (safePush pattern) ──
    var buf = []
    safePush(val) =>
        if array.size(buf) >= 50
            array.shift(buf)     // evict oldest
        array.push(buf, val)

── 2. Parallel Arrays (pseudo-multi-dim) ──
    var prices = []
    var sizes = []
    var times = []
    addOrder(price, size) =>
        array.push(prices, price)
        array.push(sizes, size)
        array.push(times, bar_index)

── 3. Scale-In Levels ──
    var scalePrices = []
    var scaleSizes = []
    for i = 1 to 3
        array.push(scalePrices, close - atr(high,low,close,14) * 0.5 * i)
        array.push(scaleSizes, 1)

── 4. Rolling Performance History ──
    var pnlHist = []
    updatePnl(pnl) =>
        safePush(pnlHist, pnl)
        winRate = array.avg(array.map... ??)  // use statistical methods
        avgWin = array.avg(array.head(pnlHist, 20))

── 5. Cooldown Tracker ──
    var missHistory = []
    trackFill(success) =>
        safePush(missHistory, success ? 0 : 1)
        missRate = array.avg(missHistory)
        // adapt position size based on missRate
        posSize = missRate > 0.5 ? 0.5 : 1.0

── 6. Safe Access Helper ──
    safeGet(arr, i) =>
        if i >= 0 and i < array.size(arr)
            arr[i]
        else
            0`},{title:"OakRing — Circular Buffer",content:`OakRing is a fixed-size circular buffer (ring buffer) that automatically
overwrites the oldest value when full. Unlike arrays, OakRing has bounded
memory — push a million values and it still uses exactly N slots.

Perfect for rolling windows, real-time tick buffers, and any streaming
computation where you only care about the last N values.

═══════════════════════════════════════════════════════════════════
CREATION
═══════════════════════════════════════════════════════════════════

    ring = oakring(20)       // ring buffer of capacity 20
    ring = oakring()         // default capacity 10

═══════════════════════════════════════════════════════════════════
METHODS
═══════════════════════════════════════════════════════════════════

    ring.push(val)           — append value (auto-evicts oldest if full)
    ring.pop()               — remove & return last (newest)
    ring.clear()             — empty the buffer
    ring.toArray()           — export as plain array [oldest..newest]
    ring.fill(val)           — fill all slots with val

═══════════════════════════════════════════════════════════════════
PROPERTIES
═══════════════════════════════════════════════════════════════════

    ring.size                — number of elements currently stored
    ring.capacity            — maximum capacity (fixed at creation)

═══════════════════════════════════════════════════════════════════
ACCESSORS
═══════════════════════════════════════════════════════════════════

    ring.first()             — oldest element (first pushed)
    ring.last()              — newest element (last pushed)
    ring[0]                  — newest element (last pushed)
    ring[1]                  — second newest
    ring[size-1]             — oldest (same as ring.first())

═══════════════════════════════════════════════════════════════════
STATISTICS (numeric buffers)
═══════════════════════════════════════════════════════════════════

    ring.sum()               — sum of all elements
    ring.avg()               — arithmetic mean
    ring.min()               — minimum value
    ring.max()               — maximum value
    ring.median()            — median value
    ring.std()               — population standard deviation
    ring.percentile(p)       — p-th percentile (0-100)

═══════════════════════════════════════════════════════════════════
USE CASES
═══════════════════════════════════════════════════════════════════

── 1. Rolling ATR Buffer ──
    var atrRing = oakring(14)
    tr = max(high - low, abs(high - close[1]), abs(low - close[1]))
    atrRing.push(tr)
    avgAtr = atrRing.avg()       // rolling mean of last 14 TR values

── 2. Tick Pressure Monitor ──
    var tickRing = oakring(100)
    tickRing.push(close > close[1] ? 1 : close < close[1] ? -1 : 0)
    pressure = tickRing.avg()    // -1 to 1, direction bias

── 3. Fill Miss Rate ──
    var fillRing = oakring(50)
    fillRing.push(fillSuccess ? 0 : 1)
    if fillRing.avg() > 0.6
        // reduce position size — too many misses

── 4. Rolling Volatility ──
    var volRing = oakring(20)
    volRing.push(roc(close, 1))
    vol = volRing.std()          // rolling standard deviation of returns`},{title:"Matrix — 2D Grid",content:`Matrix provides two-dimensional grid storage for multi-variable data,
covariance calculations, portfolio analysis, and advanced mathematical
operations on trading data.

═══════════════════════════════════════════════════════════════════
CREATION
═══════════════════════════════════════════════════════════════════

    m = matrix(3, 3)             // 3×3 zero matrix
    m = matrix(2, 4, 1.0)        // 2×4 matrix filled with 1.0

═══════════════════════════════════════════════════════════════════
METHODS
═══════════════════════════════════════════════════════════════════

    m.get(row, col)              — get element at (r, c)
    m.set(row, col, val)         — set element at (r, c)
    m.row(r)                     — get row r as array
    m.col(c)                     — get column c as array
    m.sum()                      — sum of all elements
    m.transpose()                — return new transposed matrix
    m.multiply(other)            — matrix multiplication
    m.add(other)                 — element-wise addition
    m.subtract(other)            — element-wise subtraction
    m.toArray()                  — export as 2D array

═══════════════════════════════════════════════════════════════════
PROPERTIES
═══════════════════════════════════════════════════════════════════

    m.rows                       — number of rows
    m.cols                       — number of columns

═══════════════════════════════════════════════════════════════════
INDEX ACCESS
═══════════════════════════════════════════════════════════════════

    m[0]                         — first row (as array)
    m[0][1]                      — element at row 0, column 1

═══════════════════════════════════════════════════════════════════
USE CASES
═══════════════════════════════════════════════════════════════════

── 1. Multi-Symbol Correlation Matrix ──
    // Track 3 symbols' returns in a 3×N window
    var corrMat = matrix(3, 3)

── 2. Covariance-Based Position Sizing ──
    // Build covariance matrix from asset returns
    // Use matrix operations to compute optimal weights

── 3. Feature Matrix for ML ──
    // Store [rsi, macd, volume, atr] per bar as rows
    var features = matrix(100, 4)
    barIdx = bar_index
    if barIdx < 100
        features.set(barIdx, 0, rsi(close, 14))
        features.set(barIdx, 1, macd(close, 12, 26, 9).macd)
        features.set(barIdx, 2, volume)
        features.set(barIdx, 3, atr(high, low, close, 14))

── 4. Portfolio Weights ──
    // weights × returns = portfolio return
    weights = matrix(1, 3)
    weights.set(0, 0, 0.5)
    weights.set(0, 1, 0.3)
    weights.set(0, 2, 0.2)
    returns = matrix(3, 1)
    returns.set(0, 0, roc(close, 1))
    portfolioReturn = weights.multiply(returns)`},{title:"Input Parameters",content:`input() makes your signal analysis model adjustable through the UI settings panel.

Number input:
    len = input(14, "Length")

Number with min/max/step:
    len = input(14, "RSI Length", 1, 50, 1)

Boolean toggle:
    useFilter = input(true, "Use Filter")

String input:
    label = input("Custom", "Label Text")

Inputs appear as interactive sliders/toggles in the inputs panel when
the signal analysis model is selected. Users can adjust them without touching code.`},{title:"2D Plotting — Lines & Overlays",content:`plot(value, title, color, linewidth, style?, pane?)
  Renders a series on the chart. Each bar gets one plot point.
  - value:      number to plot (close, rsi(close,14), custom formula)
  - title:      string — displayed in legend and value label
  - color:      hex/rgba string — MAY CHANGE EVERY BAR (see conditional color)
  - linewidth:  number — 1=thin, 2=medium, 3=thick, 4+=bold
  - style:      render style (see below) — defaults to "line"
  - pane:       "main" (default, overlays price chart) or "separate" (lower pane)
  The 5th arg may be a style OR the pane; "separate" is always recognized as pane.

PLOT RENDER STYLES (use the quoted string):
  "line"       — smooth glowing polyline (default)
  "stepline"   — right-angled steps (state/threshold series)
  "area"       — line with a translucent fill down to the zero baseline
  "histogram"  — vertical bars from zero baseline (MACD hist, momentum)
  "columns"    — alias of histogram (volume columns)
  "circles"    — a dot at each bar
  "cross"      — a plus mark at each bar

CONDITIONAL / PER-BAR COLOR (the heart of expressive signal analysis models):
  Because plot() runs every bar, pass a color expression and the line is
  painted segment-by-segment in that bar's color:
    c = close > open ? "#22cc88" : "#ff4477"
    plot(close, "Price", c, 2)               // green up-bars, red down-bars
    plot(rsi(close,14), "RSI",
         rsi(close,14) > 70 ? "#ff4477" : rsi(close,14) < 30 ? "#22cc88" : "#888", 2, "separate")

COLOR HELPERS:
  color.new(baseColor, transp)   — transp 0 (opaque) .. 100 (fully transparent)
  color.rgb(r, g, b, transp?)    — channels 0..255, optional transp 0..100
  color.from_gradient(value, bottomValue, topValue, bottomColor, topColor)
    — interpolates between the two colors as value moves through the range.
    heat = color.from_gradient(r, 0, 100, "#22cc88", "#ff4477")
    plot(r, "RSI Heat", heat, 2, "separate")
    glassFill = color.new("#22aaff", 80)     // 20% opacity blue
    plot(vwap(close,volume), "VWAP", color.rgb(180,140,255,20), 2)

hline(value, color, pane?)
  Draws a dashed horizontal reference line at the given value.
  CONSTANTS ONLY (e.g. RSI 70/30) — for DYNAMIC levels (fibs, pivots,
  moving S/R) use plot(level, "Title", "#hex", 1, "stepline") so the
  line follows the level instead of leaving old copies behind.
  - value: number — price level or signal analysis model threshold
  - color: hex string
  - pane: "main" or "separate"

fill(top, bottom, color)
  Fills the area between two plot values with a translucent color.
  - top:    number — upper boundary value per bar
  - bottom: number — lower boundary value per bar
  - color:  hex string — typically use rgba() for transparency

bgcolor(color)
  Colors the ENTIRE background column behind the current bar.
  - color: hex or rgba string — use low alpha for subtle shading

EXAMPLES:
    plot(close, "Price", "#ffffff", 2)
    plot(sma(close, 50), "SMA 50", "#b48cff", 2)
    plot(rsi(close, 14), "RSI", "#22cc88", 2, "separate")
    hline(70, "#ff4477", "separate")           // RSI overbought line
    hline(30, "#22cc88", "separate")           // RSI oversold line
    fill(upper, lower, "rgba(180,140,255,0.08)")  // band fill
    bgcolor("rgba(255,68,119,0.06)")           // subtle red tint`},{title:"Combining, Layering & Manipulating — Cookbook",content:`OakScript rewards composition. Stack plots, drive colors from data,
and blend translucent layers to build expressive, "works-of-art" signal analysis models —
the same way you would in PineScript. Recipes:

── 1. Heatmap line (per-bar color from value) ──
  r = rsi(close, 14)
  c = r > 70 ? "#ff4477" : r < 30 ? "#22cc88" : color.new("#b48cff", 30)
  plot(r, "RSI Heat", c, 2, "separate")
  hline(70, color.new("#ff4477", 40), "separate")
  hline(30, color.new("#22cc88", 40), "separate")

── 2. Gradient cloud (area + translucent fill between bands) ──
  basis = sma(close, 20)
  dev   = 2 * stdev(close, 20)
  upper = basis + dev
  lower = basis - dev
  plot(basis, "Basis", color.new("#b48cff", 10), 2)
  plot(upper, "Upper", color.new("#22aaff", 50), 1, "area")
  fill(upper, lower, color.new("#22aaff", 88))     // soft volatility cloud

── 3. Momentum histogram + signal line (layered MACD) ──
  m = macd(close, 12, 26, 9)
  hcol = m.hist > 0 ? "#22cc88" : "#ff4477"
  plot(m.hist,   "Hist",   hcol,      1, "histogram", "separate")
  plot(m.macd,   "MACD",   "#22aaff", 2, "separate")
  plot(m.signal, "Signal", "#ff8800", 2, "separate")

── 4. Trend ribbon (stacked EMAs colored by slope) ──
  e1 = ema(close, 8)
  e2 = ema(close, 21)
  rc = e1 > e2 ? color.new("#22cc88", 20) : color.new("#ff4477", 20)
  plot(e1, "Fast", rc, 2)
  plot(e2, "Slow", rc, 2)
  fill(e1, e2, e1 > e2 ? color.new("#22cc88", 85) : color.new("#ff4477", 85))

── 5. State background + signal markers (full dashboard) ──
  bull = close > ema(close, 50)
  bgcolor(bull ? color.new("#22cc88", 94) : color.new("#ff4477", 94))
  if crossover(ema(close,9), ema(close,21))
      plotarrow(bar_index, low, "Buy", "up", "#22cc88")
  if crossunder(ema(close,9), ema(close,21))
      plotarrow(bar_index, high, "Sell", "down", "#ff4477")
  plotchar(bar_index, high, bull ? "▲" : "▼", bull ? "#22cc88" : "#ff4477")

── 6. 2D + 3D fusion ──  (see the 3D Plotting section)
  Combine any of the above with plot3d(series, name, style, color, "separate")
  to project the signal analysis model into an orbitable 3D scene beneath the chart.

LAYERING PRINCIPLES:
  • Order matters — later plot() calls draw on top.
  • Use color.new(c, 80..95) for fills/backgrounds so layers stay readable.
  • Drive color/linewidth/value from ternaries on signal analysis models for "living" plots.
  • Keep heavy fills subtle; let one bright line lead the eye.`},{title:"2D Plotting — Shapes & Labels",content:`plotshape(bar_index, price, title, style, color, pane?)
  Places a shape marker at a specific bar + price.
  - bar_index: number — the bar index to place the marker on
  - price:     number — y-position (price level)
  - title:     string — label shown next to the shape
  - style:     string — shape type (see below)
  - color:     hex string
  - pane:      "main" or "separate"

Shape styles (use the STRING value, not unquoted):
  "triangleup"    — ▲ green buy signal (placed below bar, adaptive gap)
  "triangledown"  — ▼ red sell signal (placed above bar, adaptive gap)
  "circle"        — ● dot marker
  "cross"         — ✕ cross marker
  "xcross"        — diagonal cross
  "square"        — ■ square marker
  "diamond"       — ◆ diamond marker
  "arrowup"       — ↑ upward arrow (placed below bar, adaptive gap)
  "arrowdown"     — ↓ downward arrow (placed above bar, adaptive gap)
  "label"         — draws the title text itself as the marker
  All nine styles render as distinct glyphs (no fallback dots).

plotarrow(bar_index, price, title, direction, color?, pane?)
  Convenience wrapper that draws a directional arrow.
  - direction: "up" (default, green) or "down" (red)
  - Equivalent to plotshape(..., "arrowup"/"arrowdown", ...)
  EXAMPLE:  plotarrow(bar_index, low, "Long", "up", "#22cc88")

plotchar(bar_index, price, char, color?, pane?)
  Draws a single character / emoji marker at the bar+price.
  - char: any string — "B", "S", "★", "🚀", etc.
  EXAMPLE:  plotchar(bar_index, high, "S", "#ff4477")

text.new(x, y, text, color?, size?, id?)
  Places an unboxed text label (no background box). Pass the same id on
  later bars to update that label in place instead of adding another.
  EXAMPLE:  text.new(bar_index, high, "Swing high", "#ffd43b", 10, "swing")

label.new(x, y, text, color)
  Places a text label at a specific position (the boxed form; text.new is unboxed).
  - x:     number — bar index or pixel position
  - y:     number — price level or pixel position
  - text:  string — label content
  - color: hex string

EXAMPLES:
    plotshape(bar_index, low, "Buy", "triangleup", "#22cc88")
    plotshape(bar_index, high, "Sell", "triangledown", "#ff4477")
    plotshape(bar_index, close, "Cross", "cross", "#ff8800", "separate")
    label.new(bar_index, high, "Resistance", "#ff4477")
    label.new(bar_index, low, "Support", "#22cc88")

TIPS:
- Shapes auto-position relative to the bar: buy signals below, sell signals above
- The gap adapts to chart zoom level (barSpacing * 1.5)
- Use title="" to suppress the text label on a shape
- Shapes work in both "main" and "separate" panes`},{title:"3D Plotting — plot3d() Complete Reference",content:`plot3d(series, name, style, color, pane?, z_level?)
  Renders signal analysis model data as a 3D visualization using Three.js (WebGL).
  - series: any number array — rsi(), macd.macd, volume, custom formula
  - name:   string — title displayed in the 3D scene
  - style:  string — must be one of the 15 styles below (QUOTED)
  - color:  hex string
  - pane:   "main" (overlays price chart) or "separate" (lower pane)
  - z_level: number (optional) — depth plane. Same value = same plane (layers
    coincide); different values = separated onto parallel planes in depth.
    Omit and each layer auto-gets its own plane. Works in BOTH "3d" and "separate".
    CRITICAL for level lines: give each fib/pivot/S-R line a DISTINCT z_level
    (0, 1, 2, …) or they overlap into a twisted rope. Example:
      plot3d(fib236, "Fib 23.6", "line3d", "#00ccff", "3d", 0)
      plot3d(fib382, "Fib 38.2", "line3d", "#ffcc00", "3d", 1)
      plot3d(fib618, "Fib 61.8", "line3d", "#ff8800", "3d", 2)
    → three clean, straight, separated parallel level lines.

plotshape_3d(bar_index, price, title, shape, color, size, z_level?, pane?, rx?, ry?, rz?)
  Places a 3D geometric shape at a specific (bar, price, z) coordinate.
  - bar_index: number — X-axis position (use bar_index variable for current bar)
  - price: number — Y-axis position (e.g. high, low, close, or a custom value)
  - title: string — label for the legend
  - shape: string — "cube", "sphere", "pyramid", "torus", "diamond",
    "coneup", "conedown"
  - color: hex string or named color ("#22cc88", "#ff4477", etc.)
  - size: number — scale factor (0.2 = small, 1.0 = normal, 3.0 = large)
  - z_level: number (optional) — Z-axis position, same rules as plot3d z_level
  - pane: string (optional) — "separate" (default) renders in the lower 3D pane;
    "3d" renders in the main 3D chart scene (must also have plot3d calls with pane="3d")
  - rx, ry, rz: numbers (optional) — rotation in DEGREES around each axis,
    applied on top of any built-in orientation. Pose any shape for custom
    scenes: plotshape_3d(..., "3d", 0, 45, 0) spins it 45° around Y.

  SIGNAL CONES — the standard buy/sell markers:
  "coneup"   — auto-offsets BELOW the given price with a small gap (gap and
               cone scale with size), tip pointing UP at the bar. Use for
               BUYS at low, colored green (#22cc88).
  "conedown" — flipped upside down, auto-offsets ABOVE the given price, tip
               pointing DOWN at the bar. Use for SELLS at high, colored red
               (#ff4477).
  Pass a strength-derived size to make cones proportional to signal quality.
  Example:
    strength = min(abs(fastMa - slowMa) / atr(high, low, close, 14) + 0.6, 2.2)
    if buySig
        plotshape_3d(bar_index, low, "Buy", "coneup", "#22cc88", strength, 0, "3d")
    if sellSig
        plotshape_3d(bar_index, high, "Sell", "conedown", "#ff4477", strength, 0, "3d")
  → Shapes render only when the chart is in 3D mode.
  → 2D plotshape() does NOT render in 3D mode — use plotshape_3d instead.
  → Multiple shapes on the same bar will overlap; use size and z_level to arrange them.

label3d(bar_index, price, text, color?, size?, z_level?, pane?)
  Places a billboard TEXT label at an exact (bar, price, z) coordinate in a 3D
  scene — the tool for naming peaks, levels, zones, and signals (the way a
  market-cap landscape labels its assets or a solar-system scene names planets).
  - bar_index: number — X-axis position
  - price:     number — Y-axis position
  - text:      string — the label text (keep it SHORT: "POC", "BTC", "Breakout")
  - color:     hex string (default "#ffffff")
  - size:      number 0.2–3.0 (default 1)
  - z_level:   number (optional) — same stacking rules as plot3d
  - pane:      "separate" (default, lower 3D pane) or "3d" (main 3D scene)
  Example:
    if crossover(close, poc)
        label3d(bar_index, close, "POC RECLAIM", "#22cc88", 1.2)
  → Call it INSIDE a condition (or it stamps a label on every bar; the engine
    caps rendering at the 40 most recent labels).
  → Labels always face the camera and render on top of geometry.
  → Pair with plotshape_3d for labeled markers: shape for geometry, label3d for the name.

═══════════════════════════════════════════════════════════════════
15 VISUALIZATION STYLES — Complete Reference
═══════════════════════════════════════════════════════════════════

"surface" — Volumetric Price-Weighted Mesh
  A colored mesh surface flowing through time. Each point's height
  represents its proximity to the current bar's close price.
  - Colors: green-yellow gradient (HSL 0.35 → 0.0)
  - Requires: 40+ bars for good visual density
  - Pane: works on both "main" and "separate"
  - Main chart: floats above the price action, aligned to candle positions
  - Separate: rendered with HSL color gradient (green=low → red=high)

"ribbon" — Glowing Tube Trace with Depth Aura
  A smooth Catmull-Rom spline tube wrapped in a transparent glow band.
  - Upper band: green (#22cc88) — tracks price above center
  - Lower band: red (#ff4477) — tracks price below center
  - Center line: purple (#b48cff) emissive core
  - Best for: MACD lines, moving averages, trend signal analysis models, centerlines
  - Requires: 3+ bars (more = smoother spline)
  - Pane: works on both "main" and "separate"

"bars3d" — 3D Column/Bar Chart
  Extruded rectangular columns sized by the series value.
  - Each column is a BoxGeometry scaled by value magnitude
  - Volume: wider columns for higher relative volume
  - Color: bull=green (#22cc88), bear=red (#ff4477) with emissive glow
  - Best for: volume profiles, histogram data, delta, ADX histograms
  - Requires: 5+ bars
  - Pane: both "main" and "separate"

"scatter" — HSL Color-Coded Point Cloud
  Spheres positioned at each data point, colored by a full HSL gradient.
  - Size: proportional to volume (larger spheres = higher volume bars)
  - Color: HSL spectrum (blue/green=low, yellow=mid, red=high)
  - Jitter: slight random offset for organic cloud appearance
  - Best for: spotting clusters, divergence, overbought/oversold zones
  - Requires: 5+ bars (up to 120 points rendered)
  - Pane: both "main" and "separate"

"line3d" — Exact Straight-Segment Line
  A thin tube drawn through the EXACT data points with straight segments —
  no spline smoothing. This is the style for anything step-shaped or
  level-like: ribbon's Catmull-Rom smoothing overshoots steps into spikes.
  - Best for: fib levels, pivots, S/R lines, steplike series, secondary traces
  - Half the thickness of ribbon; renders values exactly as computed

"wireframe" — X-Ray Surface
  The surface mesh rendered in wireframe mode with reduced opacity.
  - Shows the underlying triangle structure
  - Best for: technical analysis overlay, debugging geometry
  - Combines well with "surface" for a wireframe-over-solid effect

"mesh" — Solid Surface Render
  Same geometry as "surface" but rendered as a solid mesh (opaque).
  - Best for: opaque overlays, contrast against transparent layers
  - Combines well with "wireframe" for a dual-layer effect

"helix" — Double-Helix DNA Wrapping
  Two interwoven Catmull-Rom tube strands (green/red) spiraling around
  the series timeline, connected by luminous cross-rungs and a purple
  glow core.
  - Strand 1 (green #22cc88): forward phase
  - Strand 2 (red #ff4477): reverse phase (π offset)
  - Rungs: purple (#b48cff) lines connecting strands every Nth bar
  - Core: white emissive tube running through the center
  - Best for: sine waves, cyclic signal analysis models, Elliott wave overlays
  - Requires: 3+ bars; 20+ recommended for visible helix structure
  - Pane: both "main" and "separate"

"vortex" — Spiral Tornado/Tunnel
  6 spiral arms converging on the series axis, each a Catmull-Rom tube
  with radius tapering from maxR→0 along the timeline. Spirals are
  phase-shifted and color-graded across the HSL ring.
  - 6 arms phase-shifted by 60°
  - Radius decays by 85% from start to end
  - 4 full twists over the visible span
  - Core: white emissive glow tube
  - Best for: momentum convergence, volatility cones, force fields
  - Requires: 10+ bars
  - Pane: both "main" and "separate"

"manifold" — Wireframe Lorentzian Surface Mesh
  Longitudinal + latitudinal curves forming a flowing 3D ribbon.
  8 longitudinal splines spread across the series width; cross-ribs
  connect them every Nth bar. The spread widens with volume.
  - 8 longitudinal splines with HSL color progression (purple→blue)
  - Latitudinal cross-ribs at lower opacity
  - Ghost floor grid at y=-0.5
  - Best for: volume-weighted surfaces, multi-dimensional overlays
  - Requires: 5+ bars
  - Pane: both "main" and "separate"

"nebula" — Glowing Volumetric Particle Cloud
  Dense scatter cloud with 6 glowing spheres per bar, randomly jittered
  in x/y/z. Color shifts from green (bull) to red (bear) based on
  bar direction. Size and spread scale with volume.
  - 6 particles per bar with random jitter (±0.2–0.8 spread)
  - Bullish bars: green hue cluster; Bearish: red hue cluster
  - Each particle has random size (0.02–0.08), opacity (0.3–0.9)
  - Emissive glow on every particle
  - Best for: dense volume clouds, order-flow visualization, atmosphere
  - Requires: 2+ bars; 30+ for full nebula effect
  - Pane: both "main" and "separate"

"constellation" — Star Points + Constellation Lines
  Stars positioned at each data point with interconnecting lines drawn
  between nearby points (distance < 1.2 units). Stars have bull/bear
  emissive colors and size scales by volume.
  - Stars: glowing spheres with emissive intensity ∝ volume
  - Lines: blue (#4488ff) at 15% opacity, connecting neighbors within threshold
  - Color: bull=green (#22cc88) emissive, bear=red (#ff4477) emissive
  - Best for: sparse data, signal dots, pattern recognition overlays
  - Requires: 2+ bars; 10+ for visible constellation pattern
  - Pane: both "main" and "separate"

"torus" — 3D Ring Array
  A ring (TorusGeometry) at each bar position, scaled by volume.
  Each ring rotates slightly along the z-axis, creating a flowing
  tunnel effect. A purple glow tube connects through the center.
  - Ring radius: 0.2 + volScale × 0.5
  - Tube radius: 0.02 + volScale × 0.03
  - Color follows bull/bear; emissive glow with dynamic opacity
  - Center: purple glow tube at 30% opacity
  - Best for: cyclic data, clock/radar displays, volume rings
  - Requires: 3+ bars
  - Pane: both "main" and "separate"

"trail" — Streaming Ribbon with Volume-Weighted Width
  A sinuous 3D ribbon whose width varies with volume. Built as
  individual quad segments between upper/lower edge points.
  Upper and lower edges are offset by ±(0.05 + volFrac × 0.3).
  - Each segment: flat Mesh with DoubleSide material
  - Color: bull=green, bear=red; opacity ∝ volume
  - Center: white guide line at 30% opacity
  - Best for: streaming data, real-time feeds, volume trails
  - Requires: 3+ bars
  - Pane: both "main" and "separate"

"ridgeline" — Temporal Distribution Joyplot
  Slices the series into 4–16 time windows, histograms each window's values,
  and stacks the resulting smoothed curves in depth — a "market memory"
  landscape showing where the values LIVED in each period (the classic
  temporal volume-profile look).
  - Windows: auto-sized (≈12 bars each, 4–16 ridges); bins: 28 per ridge
  - Color: HSL ramp across ridges — cool (oldest) → hot (newest)
  - Best for: price/value distributions over time, volume profiles, regime memory
  - Requires: 24+ bars (more bars = more ridges)
  - Pane: both "3d" and "separate"
  - Pair with label3d to name the point of control or key ridges

═══════════════════════════════════════════════════════════════════
PANE BEHAVIOR — Critical Details
═══════════════════════════════════════════════════════════════════

"separate" pane:
  - Renders in the dedicated 3D lower pane BELOW the main chart
  - Multiple plot3d("separate") calls STACK SIDE-BY-SIDE in the same scene
  - Automatically REPLACES the 2D secondary pane (3D takes priority)
  - Includes orbit camera controls (drag to rotate, scroll to zoom)
  - The scene has ambient + directional lighting and a grid floor
  - Resizable by dragging the chart splitter
  - 2D and 3D "separate" panes CANNOT coexist — 3D wins

"main" pane:
  - Renders as a 3D overlay ABOVE the price chart area
  - Multiple plot3d("main") calls layer in a single 3D scene
  - Uses a shared Three.js scene with perspective camera
  - Aligned to the chart's bar positions using barX() mapping
  - The scene is cleared when no 3D signal analysis models are active
  - Grid helper + ambient/directional lighting included

═══════════════════════════════════════════════════════════════════
PERFORMANCE CONSIDERATIONS
═══════════════════════════════════════════════════════════════════

- Surface/wireframe/mesh generate the most geometry (segments × price_steps triangles)
  — Works best with 100+ bars but uses more GPU memory
- Ribbon/line3d use TubeGeometry — smooth but heavier on long series
- Bars3d uses BoxGeometry per bar — lightweight even at high counts
- Scatter uses SphereGeometry per point — medium weight
- Helix/vortex/torus/trail use TubeGeometry + BoxGeometry — medium weight
- Manifold uses Line geometry — lightweight
- Nebula uses many small SphereGeometry — medium weight (6 particles × bars)
- Constellation uses SphereGeometry + LineSegments — lightweight
- Lower pane auto-caps segments: surface=80×15 grid, bars3d=80 columns, scatter=120 points
- Main chart 3D renders every frame; separate pane uses requestAnimationFrame loop
- Use fewer plot3d calls for better performance on low-end hardware`},{title:"Combining 2D & 3D — Advanced Visual Techniques",content:`The real power of OakScript comes from LAYERING 2D and 3D plots together.
Here are battle-tested patterns for incredible visuals.

═══════════════════════════════════════════════════════════════════
PATTERN 1: 2D Lines + 3D Surface (Trend Context)
═══════════════════════════════════════════════════════════════════
    // 2D: price and MA lines on the main chart
    plot(close, "Price", "#ffffff", 1)
    plot(sma(close, 20), "SMA 20", "#b48cff", 2)

    // 3D: RSI surface floating below as depth context
    r = rsi(close, 14)
    plot3d(r, "RSI Surface", "surface", "#b48cff", "separate")
    hline(70, "#ff4477", "separate")
    hline(30, "#22cc88", "separate")
  → The 2D chart shows price action with clean trend lines.
    The 3D lower pane shows the RSI landscape, making divergence
    and overbought/oversold zones instantly visible in 3D.

═══════════════════════════════════════════════════════════════════
PATTERN 2: Multi-Layer 3D Dashboard (Lower Pane)
═══════════════════════════════════════════════════════════════════
    // Layer 1: RSI as a surface (background context)
    r = rsi(close, 14)
    plot3d(r, "RSI", "surface", "#b48cff", "separate")

    // Layer 2: MACD as ribbon (floating above surface)
    m = macd(close, 12, 26, 9)
    plot3d(m.macd, "MACD", "ribbon", "#22aaff", "separate")
    plot3d(m.signal, "Signal", "ribbon", "#ff8800", "separate")

    // Layer 3: Volume as bars (ground-level context)
    plot3d(volume, "Volume", "bars3d", "#ffd43b", "separate")

    // 2D signals on the main chart
    if crossover(m.macd, m.signal)
        plotshape(bar_index, low, "MACD Bull", "triangleup", "#22aaff")
    if crossunder(m.macd, m.signal)
        plotshape(bar_index, high, "MACD Bear", "triangledown", "#ff8800")
  → The lower pane becomes a full 3D dashboard with the RSI landscape,
    MACD ribbons crossing each other, and volume bars as terrain.
    All layers orbit together with mouse drag.

═══════════════════════════════════════════════════════════════════
PATTERN 3: Floating 3D Over Main Chart
═══════════════════════════════════════════════════════════════════
    // 2D: candlestick price action (auto-rendered by the chart)
    // 2D: moving average lines
    plot(sma(close, 20), "SMA 20", "#b48cff", 2)
    plot(sma(close, 50), "SMA 50", "#ff8800", 2)

    // 3D: price surface floating ABOVE the candles
    plot3d(close, "Price Field", "surface", "#22cc88", "main")

    // 3D: volume scatter showing activity intensity
    plot3d(volume, "Vol Clusters", "scatter", "#ff6b6b", "main")
  → The price action is grounded in 2D candles with MA lines,
    while a 3D surface shows the broader price landscape and
    volume scatter reveals hidden activity clusters floating above.

═══════════════════════════════════════════════════════════════════
PATTERN 4: Signal-Driven Visuals
═══════════════════════════════════════════════════════════════════
    r = rsi(close, 14)

    // Color background based on overbought/oversold
    if r >= 70
        bgcolor("rgba(255,68,119,0.08)")
    if r <= 30
        bgcolor("rgba(34,204,136,0.08)")

    // Signal shapes at cross points
    if crossover(r, 30)
        plotshape(bar_index, low, "RSI Buy", "triangleup", "#22cc88")
    if crossunder(r, 70)
        plotshape(bar_index, high, "RSI Sell", "triangledown", "#ff4477")

    // 3D: RSI landscape showing the full oscillator wave
    plot3d(r, "RSI Wave", "surface", "#b48cff", "separate")
    hline(70, "#ff4477", "separate")
    hline(30, "#22cc88", "separate")
  → 2D bgcolor tints the chart column-by-column for overbought/oversold.
    Shapes mark exact entry/exit points.
    3D surface provides the macro view of oscillator momentum.

═══════════════════════════════════════════════════════════════════
PATTERN 5: Bollinger Bands with 3D Volume Terrain
═══════════════════════════════════════════════════════════════════
    len = input(20, "Length")
    mult = input(2.0, "Multiplier", 0.5, 4.0, 0.5)

    mid = sma(close, len)
    upper = mid + stdev(close, len) * mult
    lower = mid - stdev(close, len) * mult

    // 2D: band lines and fill
    plot(mid, "BB Mid", "#b48cff", 2)
    plot(upper, "BB Upper", "#ff4477", 1)
    plot(lower, "BB Lower", "#22cc88", 1)
    fill(upper, lower, "rgba(180,140,255,0.06)")

    // 2D: squeeze/expansion signals
    bbWidth = upper - lower
    if bbWidth < lowest(bbWidth, 20)[0]
        bgcolor("rgba(255,184,0,0.1)")  // squeeze alert

    // 3D: volume as terrain bars
    plot3d(volume, "Volume", "bars3d", "#ffd43b", "separate")
  → Classic Bollinger Bands in 2D with band fill overlay.
    3D volume bars show where real money entered during squeezes.

═══════════════════════════════════════════════════════════════════
PATTERN 6: Full-Metal Dashboard (Maximum Visual Impact)
═══════════════════════════════════════════════════════════════════
    // ═══ 2D Chart Layer ═══
    plot(sma(close, 20), "SMA 20", "#b48cff", 2)
    plot(sma(close, 50), "SMA 50", "#ff8800", 2)

    r = rsi(close, 14)
    m = macd(close, 12, 26, 9)

    if crossover(m.macd, m.signal)
        plotshape(bar_index, low, "MACD Cross", "triangleup", "#22cc88")
    if crossunder(m.macd, m.signal)
        plotshape(bar_index, high, "MACD Cross", "triangledown", "#ff4477")

    if r >= 70
        bgcolor("rgba(255,68,119,0.06)")
    if r <= 30
        bgcolor("rgba(34,204,136,0.06)")

    // ═══ 3D Lower Pane (Dashboard) ═══
    plot3d(r, "RSI Landscape", "surface", "#b48cff", "separate")
    plot3d(m.macd, "MACD", "ribbon", "#22aaff", "separate")
    plot3d(m.signal, "Signal", "ribbon", "#ff8800", "separate")
    plot3d(volume, "Volume Terrain", "bars3d", "#ffd43b", "separate")

    hline(70, "#ff4477", "separate")
    hline(30, "#22cc88", "separate")
    hline(0, "#ffffff", "separate")
  → The ultimate setup: 2D gives precise price levels, signals, and
    MA crossovers. The 3D lower pane shows the full oscillator landscape
    with MACD ribbons threading through RSI terrain and volume columns
    rising from the floor. Everything is interactive with orbit control.

═══════════════════════════════════════════════════════════════════
RULES FOR COMBINING 2D & 3D
═══════════════════════════════════════════════════════════════════

1. "main" pane: 2D plots + 3D overlays coexist — 3D floats above price
2. "separate" pane: 3D takes priority over 2D. If you have ANY
   plot3d("separate") call, the 2D secondary pane is hidden.
3. Multiple plot3d calls in the same pane STACK as layers in one scene
4. Use hline() in the same pane as plot3d for reference thresholds
5. Shapes (plotshape) always work in both panes, 2D and 3D
6. The splitter bar between main chart and lower pane is draggable
7. For pure 2D oscillators: use plot(rsi, "RSI", ..., "separate")
8. For 3D dashboards: use plot3d(rsi, "RSI", "surface", ..., "separate")`},{title:"3D Creative Visual Vocabulary — Kinematic & Topological Techniques",content:`When you need the agent to generate cutting-edge 3D signal analysis models, use
      these visual vocabularies. They transform math into geometry.
      
      ═══════════════════════════════════════════════════════════════════
      HIGHER-ORDER CALCULUS — 2nd & 3rd Derivative Signal Analysis Models
      ═══════════════════════════════════════════════════════════════════
      These are not MACD/RSI — they measure CHANGE OF CHANGE of momentum.
      
      // Velocity (1st derivative): rate of price change
      vel = close - close[1]
      
      // Acceleration (2nd derivative): change of velocity  
      acc = vel - vel[1]
      
      // Jerk (3rd derivative): change of acceleration
      jerk = acc - acc[1]
      
      // Render them as 3D ribbons to see momentum layers
      plot3d(vel, "Velocity", "ribbon", "#22aaff", "separate", 0)
      plot3d(acc, "Acceleration", "ribbon", "#ff8800", "separate", 0)
      plot3d(jerk, "Jerk", "ribbon", "#ff4477", "separate", 0)
      
      ═══════════════════════════════════════════════════════════════════
      KINEMATIC SIGNATURE — Phase-Space Embedding
      ═══════════════════════════════════════════════════════════════════
      Plot price vs its own lag to reveal attractors and cycles:
      
      // 3D phase space: (price, price[5], price[10])
      plot3d(close, "Phase Space", "scatter", "#b48cff", "main")
      // Add a 2nd trace with different z_level for depth
      plot3d(close[5], "Lag 5", "line", "#22cc88", "main", 1)
      
      When you see spiral or loop patterns, the market has
      a short-term cyclic attractor — mean reversion opportunity.
      
      ═══════════════════════════════════════════════════════════════════
      TOPOLOGICAL SIGNATURES — Knots, Wraps & Vortices
      ═══════════════════════════════════════════════════════════════════
      Cross-signal analysis model wraps detect regime changes:
      
      r = rsi(close, 14)
      m = macd(close, 12, 26, 9)
      
      // Normalize both to 0-1 range for topological comparison
      rNorm = r / 100
      mNorm = (m.macd - lowest(m.macd, 100)) / (highest(m.macd, 100) - lowest(m.macd, 100) + 0.001)
      
      // Cross-3D: when RSI wraps above MACD, trend is up
      // Use z_level=2 to float above other geometry
      plot3d(rNorm, "RSI Norm", "line", "#22cc88", "separate", 2)
      plot3d(mNorm, "MACD Norm", "line", "#ff4477", "separate", 2)
      plot3d(rNorm - mNorm, "Spread", "bars3d", "#b48cff", "separate", 2)
      
      // Mark wrap crossovers with 3D shapes
      if crossover(rNorm, mNorm)
          plotshape_3d(bar_index, high * 1.02, "Wrap Bull", "diamond", "#22cc88", 1.5, 2)
      if crossunder(rNorm, mNorm)
          plotshape_3d(bar_index, high * 1.02, "Wrap Bear", "diamond", "#ff4477", 1.5, 2)
      
      ═══════════════════════════════════════════════════════════════════
      VORTEX SHEET — Surface from Synthetic Dimensions
      ═══════════════════════════════════════════════════════════════════
      Build a surface from a single series by creating synthetic
      dimensions via phase-shifted lags:
      
      src = rsi(close, 14)
      // 3 surfaces at different phase shifts + z_levels create a vortex
      plot3d(src, "Phase 0", "surface", "#22cc88", "separate", 0)
      plot3d(src[2], "Phase 2", "surface", "#b48cff", "separate", 1)
      plot3d(src[5], "Phase 5", "surface", "#ff4477", "separate", 2)
      
      → This creates a multi-layered "vortex sheet" effect — each
        surface phase-shifted and depth-separated, producing a 3D
        toroidal wave structure when orbited.
      
      ═══════════════════════════════════════════════════════════════════
      GOLDEN RULES FOR 3D SIGNALS
      ═══════════════════════════════════════════════════════════════════
      
      1. ALWAYS use plotshape_3d() instead of plotshape() when chart is in
         3D mode — 2D shapes do NOT render in 3D mode
      2. Use z_level to layer signals: lowest signal analysis model at level 0,
         overlays at level 1-3, shapes at level 2-4
      3. Normalize signal analysis models to [0,1] range before comparing across types
      4. Higher-order derivatives (jerk, snap) produce noisier series —
         smooth them: ema(jerk, 5)
      5. Phase-space plots work best with scatter or line style, not surface
      6. Vortex sheets are GPU-intensive — use with ≤80 bars of history`},{title:"Standard Library — Moving Averages",content:`sma(source, length)         — Simple Moving Average
ema(source, length)         — Exponential Moving Average (multiplier = 2/(len+1))
wma(source, length)         — Weighted Moving Average (linear weights)
hma(source, length)         — Hull Moving Average (fast + smooth)
rma(source, length)         — Wilder's smoothed MA (as used inside RSI/ATR)
vwma(source, length)        — Volume-Weighted Moving Average
macd(source, fast, slow, signal) — MACD signal analysis model
  Returns an object with THREE properties:
    .macd   — MACD line array (fast EMA - slow EMA)
    .signal — Signal line array (EMA of MACD line)
    .hist   — Histogram array (macd - signal)
  Usage:
    m = macd(close, 12, 26, 9)
    plot(m.macd, "MACD", "#22aaff", 2)
    plot(m.signal, "Signal", "#ff8800", 1)
    plot(m.hist, "Histogram", "#b48cff", 1)

linreg(source, length, offset) — Least-squares linear regression (offset bars back)
  source: close/open/high/low/custom array
  length: number of bars
  offset: future offset (currently ignored, SMA fallback)`},{title:"Standard Library — Oscillators",content:`rsi(source, length)
  Relative Strength Index (0-100).
  Uses Wilder's smoothing: average gain/loss over \`length\` bars.

cci(high, low, close, length)
  Commodity Channel Index.
  Formula: (TP - SMA(TP)) / (0.015 × StdDev(TP))
  where TP = (H + L + C) / 3

stoch(high, low, close, length)
  Stochastic %K (0-100): where close sits in the high/low range.
  For %D, smooth it: d = sma(stoch(high, low, close, 14), 3)

roc(source, length)
  Rate of Change (%).
  ROC = ((price - price[n]) / price[n]) × 100

mom(source, length)
  Momentum: source - source[length].

stdev(source, length)
  Standard Deviation.

median(source, length)
  Rolling median over the window.`},{title:"Standard Library — Volume & Volatility",content:`vwap(close, volume)
  Volume Weighted Average Price.
  Cumulative: Σ(V×P) / ΣV, computed bar by bar.

atr(high, low, close, length)
  Average True Range (EMA of True Range).
  True Range = max(H-L, |H-C[1]|, |L-C[1]|)

trueRange(high, low, close)
  Raw True Range array (before smoothing).

adx(high, low, close, length)
  Average Directional Index.
  Measures trend strength (0-100), NOT direction.
  Calculated via +DI, -DI, and DX smoothing.

mfi(high, low, close, volume, length)
  Money Flow Index (0-100) — volume-weighted RSI.

obv(close, volume)
  On-Balance Volume — cumulative volume flow.

cmf(high, low, close, volume, length)
  Chaikin Money Flow (-1..1) — buying vs selling pressure.`},{title:"Standard Library — Signal Detection",content:`crossover(a, b)
  Returns true when series a crosses ABOVE series b.
  Condition: prev_a <= prev_b AND current_a > current_b.

crossunder(a, b)
  Returns true when series a crosses BELOW series b.
  Condition: prev_a >= prev_b AND current_a < current_b.

barssince(condition)
  Returns number of bars since the condition was last true.
  Returns -1 if never true.

highest(source, length)
  Highest value over the last \`length\` bars.

lowest(source, length)
  Lowest value over the last \`length\` bars.

pivothigh(source, leftBars, rightBars)
  Pivot-high PRICE on the bar where the pivot CONFIRMS (rightBars after
  the actual high); NaN on all other bars. Test with \`ph > 0\`.
  Track the latest: var lastPh = 0.0; if ph > 0 { lastPh := ph }

pivotlow(source, leftBars, rightBars)
  Same for pivot lows — the standard building block for swing levels,
  fib anchors, and support/resistance.

cum(source)
  Cumulative sum from bar 0 to current bar.

change(source)
  Difference from previous bar: source - source[1].

correlation(a, b, length)
  Pearson correlation coefficient between two series over a window.`},{title:"Math & String Utilities",content:`Math functions:
  abs(x)    min(a,b)  max(a,b)  floor(x)  ceil(x)  round(x)
  sqrt(x)   log(x)    log10(x)  exp(x)    sin(x)    cos(x)    tan(x)
  asin(x)   acos(x)   atan(x)   atan2(y, x)   inverse trig, in radians
  pow(base, exponent)   sign(x)   avg(a, b, ...)

Type conversion:
  tostring(x)   — convert number/boolean to string
  tonumber(x)   — convert string to number

String formatting:
  str.format("Price: {}", close)  — replaces {} with value
  "Value: " + tostring(close)     — concatenation`},{title:"Execution Model (Bar-by-Bar)",content:`OakScript executes your script once per bar, from bar 0 to the last bar:

1. Before each bar execution, built-in variables are set:
   close, open, high, low, volume, time = current bar's values
   bar_index = current position (0-based)

2. var variables carry their value from the PREVIOUS bar
   — They are NOT reset between bars
   — They ARE reset when the script is reloaded (input changes)

3. varip variables carry their value across bars AND reloads
   — Rarely needed; use for counters that must survive input edits

4. Regular variables (no var/varip) are recomputed from scratch each bar

5. plot/plotshape/hline/fill/bgcolor calls are COLLECTED per bar
   — They are NOT drawn immediately; all plots are rendered after execution

6. plot3d calls work differently:
   — They are collected once per FULL execution (not per bar)
   — The series array is reconstructed from all bars' values
   — plot3d emits AFTER the full bar loop completes

7. Errors on individual bars are captured and displayed WITHOUT
   stopping execution of subsequent bars`},{title:"Alerts & Webhooks",content:`alert(message)
  Fires a browser notification with the given message.

alertcondition(condition, title, message)
  Only fires when the condition is true on the current bar.

Alerts are sent as browser notifications and POSTed as JSON
to any configured webhook URL.`},{title:"Consensus Gate",content:`Deterministic multi-condition confirmation for a signal — require
several independent conditions to agree on the SAME bar before you
alert on it, instead of firing on any single condition alone.

consensus.vote(name, condition)
  Registers a named boolean vote for the current bar and returns
  condition unchanged, so it composes inline with your own logic:
    trendUp = consensus.vote("trend", close > sma(close, 50))
    momentumUp = consensus.vote("momentum", rsi(close, 14) > 50)
    volumeConfirms = consensus.vote("volume", volume > sma(volume, 20))

consensus.ratio()
  Fraction (0-1) of this bar's registered votes that were true.
consensus.count()
  Count of this bar's registered votes that were true.
consensus.total()
  Total votes registered on this bar (true + false).

  if consensus.ratio() >= 0.66
      alert("Confirmed: " + tostring(consensus.count()) + "/" + tostring(consensus.total()) + " conditions agree")

Votes reset every bar automatically — nothing to clear yourself.
There is no cross-script or LLM-based voting here: every "vote" is a
plain boolean condition the SAME script evaluates, so the gate is
fully deterministic and reproducible from the same script and bars.`},{title:"Common Pitfalls & Solutions",content:`1. "plot3d emits no geometry"
   → Check that your series has enough values (≥3 bars).
   → NaN values in the series are filtered out.
   → Ensure color is a hex string: "#22cc88" not "green".

2. "Signals appear at wrong position"
   → plotshape(bar_index, ...) places at the CURRENT bar.
   → Triangleup shapes appear BELOW the bar (adaptive gap).
   → Triangledown shapes appear ABOVE the bar (adaptive gap).

3. "2D secondary pane disappeared"
   → Any plot3d("separate") call hides the 2D secondary pane.
   → Remove all plot3d("separate") calls to restore 2D lower pane.

4. "MACD returns a single value, not .macd/.signal/.hist"
   → You MUST use m.macd, m.signal, m.hist to access the components.
   → m = macd(close, 12, 26, 9); plot(m.macd, "MACD", "#22aaff", 2)

5. "Condition never triggers"
   → Use == for comparison, NOT = (which is assignment).
   → crossover/crossunder return boolean arrays — access with [0] for current.

6. "Script runs but nothing shows"
   → Ensure at least one plot/plotshape/plot3d call exists outside conditionals.
   → Check that conditions actually evaluate true.

7. "3D performance is slow"
   → Reduce series length or use simpler styles (bars3d, scatter).
   → Avoid multiple surface/wireframe calls on the same pane.
   → Set performance mode to "medium" or "low" in settings.

8. "A loop runs forever / the page freezes"
   → Almost always an indentation mistake: a brace-less if/while/for block
     requires every statement in it to sit at the EXACT SAME column. If one
     line is indented differently, it falls OUTSIDE the block — for a while
     loop, this can strand the counter update (e.g. i := i + 1) outside the
     loop body, so the condition never changes and it never terminates.
   → Fix: switch that block to { } braces, which have no indentation
     requirement, or carefully re-align every statement in the block.

9. "Should I use { } or indentation?"
   → Both work. Prefer { } braces for any block with more than one
     statement, or with nested if/while/for — they can't misparse.
   → Indentation style is fine for short, single-line bodies.`},{title:"Example: RSI Divergence Detector",content:`rsiLen = input(14, "RSI Length")
ob = input(70, "Overbought")
os = input(30, "Oversold")

r = rsi(close, rsiLen)

// Track swing highs/lows with persistent state
var prevHigh = 0.0
var prevRsiHigh = 0.0
var prevLow = 999999.0
var prevRsiLow = 0.0

if crossunder(r, ob)
    prevHigh := high
    prevRsiHigh := r

if crossover(r, os)
    prevLow := low
    prevRsiLow := r

// Bearish divergence: price higher, RSI lower
if prevHigh > 0 and high > prevHigh and r < prevRsiHigh
    plotshape(bar_index, high, "Bear Div", "triangledown", "#ff4477")

// Bullish divergence: price lower, RSI higher
if prevLow < 999999 and low < prevLow and r > prevRsiLow
    plotshape(bar_index, low, "Bull Div", "triangleup", "#22cc88")

// 2D RSI line + reference levels
plot(r, "RSI", "#b48cff", 2, "separate")
hline(ob, "#ff4477", "separate")
hline(os, "#22cc88", "separate")

// 3D RSI landscape (lower pane dashboard)
plot3d(r, "RSI Wave", "surface", "#b48cff", "separate")`},{title:"Example: MACD Dashboard",content:`fast = input(12, "Fast")
slow = input(26, "Slow")
sig = input(9, "Signal")

m = macd(close, fast, slow, sig)

// 2D signal markers
if crossover(m.macd, m.signal)
    plotshape(bar_index, low, "Bull Cross", "triangleup", "#22aaff")

if crossunder(m.macd, m.signal)
    plotshape(bar_index, high, "Bear Cross", "triangledown", "#ff8800")

// Histogram color coding
if m.hist > 0
    bgcolor("rgba(34,136,255,0.04)")

// 3D ribbon dashboard
plot3d(m.macd, "MACD Line", "ribbon", "#22aaff", "separate")
plot3d(m.signal, "Signal Line", "ribbon", "#ff8800", "separate")
plot3d(m.hist, "Histogram", "bars3d", "#b48cff", "separate")

hline(0, "#ffffff", "separate")`},{title:"Super Visual Engine — Particles, Bloom & Atmosphere",content:`DAFE Charts now features a GPU-accelerated visual engine with
WebGPU compute shaders for particle physics, Three.js post-processing
for bloom/glow effects, and volumetric atmosphere rendering.

═══════════════════════════════════════════════════════════════════
GPU PARTICLE SYSTEM
═══════════════════════════════════════════════════════════════════

The particle system renders 500-8000+ physics-driven particles
with gravity, drag, turbulence, and vortex forces. Particles flow
around the chart like cosmic dust, responding to price action.

Color modes (set via Settings → Background):
  "cosmic"    — Purple/blue/white nebula palette (default)
  "thermal"   — Red/orange/yellow heat-map coloring
  "electric"  — Blue/cyan/white electric arc coloring
  "velocity"  — Color shifts based on particle speed

Performance scaling:
  Ultra:  8192 particles (GPU compute required)
  High:   4096 particles
  Medium: 2048 particles
  Low:     512 particles (CPU fallback)

The system auto-detects WebGPU support and falls back to CPU
rendering if unavailable. GPU path uses compute shaders for
10-50x performance over CPU particles.

═══════════════════════════════════════════════════════════════════
BLOOM POST-PROCESSING
═══════════════════════════════════════════════════════════════════

The 3D chart renderer (Three.js WebGL) now includes Unreal Engine-
style bloom post-processing. This adds a natural glow to bright
areas of the chart:
- Candle bodies emit color-specific glow (green for bull, red for bear)
- 3D volume extrusions produce atmospheric radiance
- Model ribbons and surfaces glow with their assigned colors
- Bloom strength auto-adapts to performance mode

═══════════════════════════════════════════════════════════════════
VOLUMETRIC FOG
═══════════════════════════════════════════════════════════════════

FogExp2 depth fog in the 3D chart creates atmospheric depth:
- Bars further back in time fade into darkness
- Volume profile extrusions emerge from the fog
- Grid lines fade with distance for visual depth

═══════════════════════════════════════════════════════════════════
COMPOSITING LAYERS
═══════════════════════════════════════════════════════════════════

The visual engine composites in this order (back to front):
1. Deep-space / atmospheric background
2. Perspective floor grid
3. 3D candle extrusions (isometric)
4. 3D volume profile (depth-extruded)
5. OakScript 3D overlays (plot3d main pane)
6. GPU particle system (cosmic dust layer)
7. Price axis + grid labels
8. 2D OakScript plots (lines, shapes, fills)
9. Crosshair + tooltips
10. Status bar overlay

This ensures 2D elements render above 3D, and particles flow
behind UI elements for a cinematic look.`},{title:"Agent Integration (AI-Powered Editor)",content:`The Agent is an expert OakScript coder that can:
- 💡 Brainstorm — suggest signal analysis model ideas based on your chart
- ✍️ Generate — create signal analysis models from natural language descriptions
- ✏️ Edit — modify existing signal analysis model code
- 🔧 Fix — diagnose and auto-correct syntax/runtime errors
- 📊 Analyze — review signal analysis model metrics and suggest improvements

How it works:
1. Your message + chart state + current source code → sent to LLM
2. LLM returns corrected/improved code in triple-backtick oakscript fences
3. In ask mode (the default), the proposal is drawn on the chart right away, marked "PREVIEW · not applied to your indicator", and a review panel offers 👁 View Diff | ▶ Test Run | ✓ Accept & Apply | ✕ Decline
4. Preview and Test Run only draw the proposal. The editor text and the accepted indicator stay as they were, and the proposal cannot send alerts, emit live signals, or trade
5. ✓ Accept & Apply writes the code to the editor and applies it permanently
6. ✕ Decline discards the proposal and changes nothing

Auto-accept agent edits (checkbox in the editor): when ON, each agent edit is applied at once, with no review step. Test Run still only previews.

Keyboard: Ctrl+Alt+G = Generate | Ctrl+Alt+F = Fix | Ctrl+Alt+B = Brainstorm | Ctrl+Alt+M = Metrics | Ctrl+Alt+V = Validate`},{title:"OakGuard — Verifying AI-Written Indicators",content:`OakGuard is the verification layer for indicators the agent writes. When a
script passes the validator but is broken when it runs (a length of 0, a
dotted call that does not exist, a breakout compared with a highest() that
includes the current bar so it can never fire), the model selected for the
editor writes a declarative rule that would have caught it. An independent referee scores the
rule against broken variants, some held out from the model, and against the
known-good corpus (the shipped library plus contrast scripts). Only rules that
catch every variant and raise no false alarm are promoted, and the editor
applies them to everything the agent writes.

Open it from Settings → LLM Configuration (⬢ OAKGUARD), or add ?oakguard=1
to the address. ?oakguard=1&backend=none runs it with no backend.

▶ Run live calls whatever model the editor is set to, through your backend.
↻ Replay recorded run re-grades a recorded run with today's referee; verdicts
are recomputed, never replayed.
Download report saves a self-contained HTML report of the run.
Reset playbook returns the rules to version 1, so you can rehearse from the start.

Candidates are data, never code, and no candidate can change how it is scored.`},{title:"Drawing Objects — Lines, Boxes, Polylines, Circles, Arrows",content:`Persistent chart objects — unlike plot()/plotshape(), which add one point
per bar to a running series, these calls create discrete objects (lines,
boxes, polylines, circles, arrows) anchored at bar_index/price coordinates.
Every object type below shares the SAME id-based lifecycle (see THE ID
IDIOM further down).

line.new(x1, y1, x2, y2, color?, width?, style?, extend?, id?)
  - x1, x2: number — bar_index anchors (the two endpoints' bars)
  - y1, y2: number — price anchors (the two endpoints' prices)
  - color:  hex string (default "#b48cff")
  - width:  number — pixels (default 1)
  - style:  "solid" | "dashed" | "dotted" (default "solid")
  - extend: "none" | "left" | "right" | "both" (default "none") — projects
    a ray from the segment out to the edge of the pane
  - id: string — omit for a fresh auto-id every call, or pass the SAME
    string to update this exact line in place (see THE ID IDIOM below)
  Returns: the id (string).

line.delete(id)
  Removes the line with that id. No-op (does not error) if not found.

box.new(left, top, right, bottom, borderColor?, bgColor?, width?, id?)
  - left, right: number — bar_index anchors
  - top, bottom: number — price anchors
  - borderColor: hex string (default "#b48cff")
  - bgColor: fill color, typically rgba() for translucency
    (default "rgba(180,140,255,0.15)")
  - width: number — border pixels (default 1)
  - id: same replace-in-place rule as line.new
  Returns: the id.

box.delete(id)
  Removes the box with that id.

circle.new(x1, y1, x2, y2, color?, bgColor?, width?, id?)
  Draws an ellipse INSCRIBED inside the bounding box (x1,y1)-(x2,y2) — pass
  the same point twice (x1==x2, y1==y2) for a small dot-style marker.
  - color: stroke hex (default "#b48cff")
  - bgColor: fill, e.g. "transparent" (default) or an rgba() string
  - width: stroke pixels (default 1)
  - id: same replace-in-place rule
  Returns: the id.

arrow.new(x1, y1, x2, y2, color?, width?, id?)
  A freeform two-point arrow from (x1,y1) to (x2,y2) with the arrowhead at
  the SECOND point — distinct from plotarrow(), which is a fixed up/down
  buy/sell marker anchored to a single bar.
  Returns: the id.

polyline.new(points, color?, width?, closed?, id?)
  - points: array of [bar_index, price] pairs, e.g.
    [[10, 100], [15, 105], [20, 98], [25, 103]]
  - color: hex (default "#b48cff")
  - width: pixels (default 1)
  - closed: boolean — true connects the last point back to the first,
    forming a loop (default false)
  - id: same replace-in-place rule
  Returns: the id.

linefill.new(lineId1, lineId2, color)
  Fills the band between two EXISTING line.new lines, referenced by their
  ids. Both lines must already exist (created this bar or an earlier one).
  A mistyped or not-yet-created id simply renders nothing — it does not
  error or crash the script.
  - color: typically an rgba() string for translucency
  Re-calling with the same two ids just updates the same fill in place, so
  there's rarely a reason to keep its return value.

THE ID IDIOM — this is the single most important thing to understand about
every drawing object above. Your script re-runs from scratch every bar
(see Execution Model), so a .new() call does NOT mean "create another
one." It means "find the object with this id, or create it if it doesn't
exist yet, then overwrite its fields." Two opposite idioms fall out of
this:

REPLACE-IN-PLACE — give the object a literal, STABLE id so repeated calls
keep updating the SAME object instead of stacking duplicates. Use this for
anything that should look like ONE thing moving or growing over time.

  Worked example — a trendline that follows the latest 20-bar pivot high:
    var pivotBar = 0
    var pivotPrice = 0.0
    if high == highest(high, 20) {
        pivotBar := bar_index
        pivotPrice := high
    }
    line.new(pivotBar, pivotPrice, bar_index, close, "#22aaff", 2, "solid", "right", "trend1")

  Because the id "trend1" never changes, this stays ONE line whose right
  endpoint keeps re-anchoring to the current bar/close — not a stack of
  hundreds of overlapping lines.

  Worked example — a consolidation zone that grows while price stays
  tight, and resets when it breaks out:
    var boxLeft = 0
    var boxTop = 0.0
    var boxBottom = 999999.0
    tight = (high - low) < atr(high, low, close, 14) * 0.6
    if tight {
        boxTop := max(boxTop, high)
        boxBottom := min(boxBottom, low)
        box.new(boxLeft, boxTop, bar_index, boxBottom, "#ffcc00", "rgba(255,204,0,0.12)", 1, "zone1")
    } else {
        boxLeft := bar_index
        boxTop := high
        boxBottom := low
    }

  The id "zone1" pins this to ONE rectangle that widens right and expands
  top/bottom as the range persists, instead of a new box every bar.

OMITTED ID — leave the id off and every firing gets its own fresh object,
which is exactly right for "mark every occurrence." An omitted id auto-
expands to a name built from the object type and the firing bar (something
like "line:auto:482"), and each object type has its own rolling cap (30
for line/box/circle/arrow, 20 for polyline/linefill/image, 6 for table) —
the oldest is silently evicted once the cap is hit, so "one per signal"
signal analysis models never need manual cleanup.

  Worked example — mark every confirmed pivot with a small circle:
    ph = pivothigh(high, 3, 3)
    if ph > 0
        circle.new(bar_index, ph, bar_index, ph, "#ff8800", "transparent", 2)

    pl = pivotlow(low, 3, 3)
    if pl > 0
        circle.new(bar_index, pl, bar_index, pl, "#22aaff", "transparent", 2)

barcolor(color, pane?)
  Recolors the candle body/wick for the CURRENT bar directly — not a
  drawing object (no id, nothing to replace-in-place; every bar that calls
  it just overrides that bar's color). pane is accepted for signature
  symmetry with the other builtins but only "main" is currently supported.

    if close > open and close > sma(close, 50)
        barcolor("#22cc88")
    else if close < open and close < sma(close, 50)
        barcolor("#ff4477")`},{title:"Tables & Dashboards",content:`table.new(position, columns, rows, bgColor?, id?)
  Creates a SCREEN-anchored panel (position is relative to the canvas
  corner, not a bar/price — unlike every other drawing object) and returns
  a live table handle.
  - position: string, one of:
      "top_left"     "top_right"     "top_center"
      "middle_left"  "middle_center" "middle_right"
      "bottom_left"  "bottom_right"  "bottom_center"
  - columns, rows: number — grid size
  - bgColor: panel background, typically rgba()
    (default "rgba(20,20,30,0.85)")
  - id: string — same replace-in-place idiom as line.new/box.new/etc.
    ALWAYS give a dashboard table a stable literal id — omitting it means
    a brand-new table (capped at 6 total) is created every single bar,
    which is almost never what a dashboard wants.
  Returns: a table handle. Call handle.cell(...) on it directly, or pass
  it to the free-function form table.cell(...) below — both work
  identically.

table.cell(handle, col, row, text, bgColor?, textColor?)
  Sets one cell's contents. col/row are 0-indexed.
  - text: string — use tostring(x) to format numbers
  - bgColor, textColor: optional per-cell hex/rgba overrides

Because the whole script re-runs every bar, rebuild the table's cell text
every bar — this is normal (the same idiom Pine's own table type uses for
dashboards), not a workaround or a limitation.

EXAMPLE: session stats corner dashboard
    var dash = table.new("top_right", 2, 4, "rgba(10,10,20,0.9)", "stats")

    r = rsi(close, 14)
    atrv = atr(high, low, close, 14)
    trendUp = close > sma(close, 50)

    table.cell(dash, 0, 0, "RSI", "rgba(180,140,255,0.15)", "#ffffff")
    table.cell(dash, 1, 0, tostring(r), "rgba(180,140,255,0.15)", "#ffffff")
    table.cell(dash, 0, 1, "ATR", "", "#ffffff")
    table.cell(dash, 1, 1, tostring(atrv), "", "#ffffff")
    table.cell(dash, 0, 2, "Trend", "", "#ffffff")
    table.cell(dash, 1, 2, trendUp ? "UP" : "DOWN", "", trendUp ? "#22cc88" : "#ff4477")
    table.cell(dash, 0, 3, "Close", "", "#ffffff")
    table.cell(dash, 1, 3, tostring(close), "", "#ffffff")

  table.new() is called with a stable id ("stats") so it stays ONE panel
  pinned to the top-right corner regardless of zoom/pan; the four
  table.cell() calls below it just refresh that same panel's text and
  colors every bar.`},{title:"Images — Import & Signals",content:`image.new(x, y, source, width?, height?, anchor?, opacity?, rotation?, id?)
  Places a persistent image at a chart position (bar_index/price, like
  line.new/box.new — NOT screen-space like table.new).
  - x: number — bar_index anchor
  - y: number — price anchor
  - source: string — see SOURCE below
  - width, height: number — PIXELS (default 48, 48)
  - anchor: which point of the image sits at (x,y) — "center" (default),
    "top_left", "top_right", "bottom_left", "bottom_right"
  - opacity: number 0..1 (default 1)
  - rotation: number — degrees (default 0); reuses the same rz field
    plot3d shapes use for rotation
  - id: same replace-in-place idiom as line.new/box.new/etc.
  Returns: the id.

plotimage(bar_index, price, source, width?, height?, pane?, id?)
  A per-bar signal marker — the image equivalent of plotshape()/
  plotarrow()/plotchar(). Fires a fresh marker every time its surrounding
  condition is true.
  - width, height: PIXELS (default 24, 24 — smaller than image.new's
    default since this is meant as a marker, not a watermark)
  - pane: "main" (default) or "separate"

plotimage_3d(bar_index, price, source, size?, z_level?, pane?, rx?, ry?, rz?)
  The 3D billboard version — same signal-marker role as plotimage, but for
  plot3d scenes. Renders as a camera-facing sprite (not a rotatable mesh).
  - size: scale factor, same convention as plotshape_3d's size (default 1)
  - z_level: depth plane, same convention as plot3d's z_level (default 0)
  - pane: "3d" (renders in the main 3D scene, alongside plot3d(..., "3d",
    ...) calls) or "separate" (default — the lower 3D pane)
  - rx, ry, rz: degrees (default 0) — accepted for signature symmetry with
    plotshape_3d, but a billboard sprite always faces the camera regardless

SOURCE — every image builtin resolves its source string the SAME way:
1. Inline data URI — a self-contained string starting with "data:image/",
   e.g. "data:image/png;base64,iVBORw0KG...". The image travels with the
   script text itself, no external file needed.
2. Saved asset name — any other string is looked up by EXACT NAME in your
   local image library. Upload a PNG or JPEG (5MB cap) via the editor's
   Images panel (the 🖼️ Image Assets toolbar button) and give it a name;
   clicking that name in the panel copies a ready-to-paste image.new(...)
   snippet using it to your clipboard.
A source matching neither form resolves to nothing — the object is still
created but renders no pixels; nothing crashes.

PIXELS, NOT PRICE UNITS: width/height (image.new, plotimage) and size
(plotimage_3d) are all screen-space values — exactly like label size and
plotshape_3d's size — NOT chart price units. An image stays a constant
on-screen size as you zoom/pan the price axis; it does not grow or shrink
with the chart.

EXAMPLE: logo watermark in the corner
    // Upload your logo once via the Images panel, name it "logo"
    image.new(bar_index, high, "logo", 64, 64, "top_right", 0.35, 0, "watermark")

  Called unconditionally every bar with the SAME id ("watermark"), this
  stays ONE image whose anchor keeps tracking the newest bar/high, sitting
  at 35% opacity so it doesn't compete with the price data.

EXAMPLE: custom icon buy/sell signal marker
    fastMa = ema(close, 9)
    slowMa = ema(close, 21)

    if crossover(fastMa, slowMa)
        plotimage(bar_index, low, "buy_icon", 20, 20)

    if crossunder(fastMa, slowMa)
        plotimage(bar_index, high, "sell_icon", 20, 20)

  Upload "buy_icon"/"sell_icon" PNGs via the Images panel first (or swap in
  inline data URIs for a fully self-contained script) — each crossover/
  crossunder then drops its own small icon at that bar.`},{title:"Analyst Overlay Tools — Fibonacci, Gann, Regression Channel",content:`fibretracement.new(x1, y1, x2, y2, levels?, colorUp?, colorDown?, id?)
  Draws a Fibonacci retracement as a set of dashed, right-extending level
  lines — sugar built directly on line.new (each level is a real line
  object under the hood), not a separate drawing primitive.
  - x1, x2: number — bar_index anchors (levels ray rightward past x2)
  - y1: number — the price that maps to the 0% level
  - y2: number — the price that maps to the 100% level
  - levels: array of ratios
    (default [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1])
  - colorUp: color for ratios <= 0.5 (default "#22cc88")
  - colorDown: color for ratios > 0.5 (default "#ff4477")
  - id: a BASE id — each level gets its own derived sub-id, so passing the
    SAME base id next time updates every level line in place; omit it and
    each call creates a fresh set (same replace-in-place idiom as
    line.new, applied per level)
  Returns: the base id.

  EXAMPLE:
    swingHigh = highest(high, 50)
    swingLow = lowest(low, 50)
    fibretracement.new(bar_index - 50, swingLow, bar_index, swingHigh, [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1], "#22cc88", "#ff4477", "fib1")

gannfan.new(x1, y1, angleUnit?, color?, id?)
  Draws the 7 classic Gann angles (1x1, 1x2, 2x1, 1x4, 4x1, 1x8, 8x1) as
  dotted, right-extending rays from a single origin — also sugar over
  line.new.
  - x1, y1: number — the origin bar_index/price (usually a swing pivot)
  - angleUnit: number — price-per-bar scale for the 1x1 ("45 degree")
    angle (default 1); tune this to the instrument's typical bar-to-bar
    price movement or the fan won't look meaningful
  - color: hex (default "#b48cff")
  - id: base id, same per-line derivation/replace-in-place rule as
    fibretracement.new
  Returns: the base id.

  EXAMPLE:
    pl = pivotlow(low, 5, 5)
    var originBar = 0
    var originPrice = 0.0
    if pl > 0 {
        originBar := bar_index - 5
        originPrice := pl
    }
    gannfan.new(originBar, originPrice, 0.5, "#ffcc00", "gann1")

regression.channel(source, length, mult?) — a CALCULATION, not a drawing
primitive. Unlike everything above, this does not draw anything by
itself. It returns three number arrays for the current bar — same shape
as macd() — and it is YOUR script's job to plot() and fill() them:
  .mid   — the regression midline over the window (a true least-squares
           fit, the same one linreg() uses)
  .upper — mid + mult * stdev(source, length)
  .lower — mid - mult * stdev(source, length)

EXAMPLE:
    rc = regression.channel(close, 100, 2)
    plot(rc.mid, "Mid", "#b48cff", 2)
    plot(rc.upper, "Upper", "#22aaff", 1)
    plot(rc.lower, "Lower", "#22aaff", 1)
    fill(rc.upper, rc.lower, "rgba(34,170,255,0.08)")

This is built from the exact same plot()/fill() primitives as any other
band signal analysis model (compare the "Gradient cloud" recipe earlier) —
regression.channel just supplies the three series; there is no auto-drawn
channel object to reach for instead.`},{title:"Model Execution — model.entry / model.exit / model.confidence / model.stopLoss / model.takeProfit",content:`model.entry(direction, id?, qty?)        model.longEntry(id?, qty?)
model.exit(id?)                          model.shortEntry(id?, qty?)
model.longExit(id?)                      model.shortExit(id?)
model.confidence(value)                  model.stopLoss(value, mode?)
                                          model.takeProfit(value, mode?)
  Order-EVENT builtins consumed by the Time Machine backtest engine (the
  ⏱️ Backtest panel) AND the live paper auto-trader (per-model 🤖 arm
  toggle in the Active Signal Models list) — NOT rendering calls. A script
  that calls these can still be used as a normal signal analysis model
  (plot()/plotshape() etc. keep working exactly as before); the model.*
  calls simply do nothing when neither consumer is active.

  This IS the point of Signal Analysis Models: one script is both the
  chart study AND the executable model — no separate "indicator version"
  and "strategy version" of the same idea. A script with no model.* calls
  at all is still fully backtestable/auto-tradable if it plots Buy/Sell
  shapes (plotshape/plotshape_3d) — the Signal Engine derives entries and
  exits from the marker labels automatically (see the Signals dropdown in
  the Backtest panel: Auto / model.* only / plotted shapes).

  ENTRY forms:
  - model.entry(direction, id?, qty?) — direction is "long" or "short"
  - model.longEntry(id?, qty?) / model.shortEntry(id?, qty?) — direction
    baked into the name, same effect as model.entry("long"/"short", ...)
  - id: a label carried on the order for readability — see POSITION-LEVEL
    below; it is NOT compared when deciding whether an order fills
  - qty: number of units (default: the backtest panel's "Qty/trade" field,
    or the auto-trader's qty field when trading live)

  EXIT forms:
  - model.exit(id?) — closes the open position for this symbol, whichever
    side it is (no-op if flat)
  - model.longExit(id?) / model.shortExit(id?) — DIRECTION-CONDITIONAL:
    only closes if the open position is currently that side (a shortExit
    while long is a no-op) — lets a long/short model manage each side
    independently instead of one exit condition closing whatever's open

  SIGNAL METADATA (sticky — applies to every subsequent entry until
  changed or cleared with a value <= 0):
  - model.confidence(value) — a 0-1 score. Metadata only, carried through
    to backtest results and live signals for your own review — it is
    NEVER a hidden position-size multiplier.
  - model.stopLoss(value, mode?) / model.takeProfit(value, mode?) — mode
    is "pct" (default) or "abs" ($ distance). Attaches a bracket to the
    NEXT entry(ies), overriding the backtest form's SL/TP config for just
    that entry. No trailing-stop form here — trailing stays a Backtest
    panel-level-only option.

  POSITION-LEVEL, NOT ID-LEVEL: the paper broker tracks one position per
  SYMBOL, not per id. So an entry is a no-op if a position is already
  open (no pyramiding), and an exit always closes the ENTIRE matching
  position (no partial-exit or per-id close).

  EXECUTION MODEL: the backtest runs your script ONCE over the full
  historical range exactly like a normal chart render (persist/var state
  and warmup carry across the whole run, unbroken). Every model.* call
  your script makes is recorded as a signal on the bar it fired; the
  backtest engine then fills it at the FOLLOWING bar's open price (never
  the same bar's close) — the standard no-lookahead assumption, since a
  signal computed from a bar's own close cannot realistically be acted on
  until the next bar opens. The live paper auto-trader uses the same
  next-evaluation semantics.

  INTRABAR BRACKETS: once a stop-loss/take-profit/trailing bracket is
  live, it's checked against each bar's FULL high/low range, not just its
  open and close — a wick that touches a level and reverses before the
  close still fills, with gap-through pricing when a bar's open already
  cleared the level. Only brackets get this — signal-driven entries/exits
  above still fill at next-bar-open, since that's the no-lookahead rule,
  not a fill-precision limitation.

  UNCONDITIONAL CALLS: exactly like plotshape(), an unconditional top-level
  model.entry/exit fires on every single bar — almost always a mistake.
  Wrap it in a signal condition (the validator will warn you if you don't).

  EXAMPLE — MA-crossover long/short model with a stop and confidence:
    fast = sma(close, 5)
    slow = sma(close, 20)
    buySig = crossover(fast, slow)
    sellSig = crossunder(fast, slow)
    if buySig {
        model.confidence(0.7)
        model.stopLoss(1.5)
        model.longEntry("ma_cross")
    }
    if sellSig {
        model.longExit("ma_cross")
    }
    plot(fast, "Fast", "#22cc88", 1)
    plot(slow, "Slow", "#ff4477", 1)

  LEGACY ALIASES: strategy.entry(direction, id?, qty?) and strategy.exit(id?)
  still work exactly as before (identical execution to model.entry/
  model.exit) — kept for existing scripts. Prefer model.* in new scripts;
  strategy.entry/exit have no equivalent of longExit/shortExit's
  direction-conditional behavior or the confidence/bracket metadata calls.

  The Backtest panel reports in-sample and out-of-sample stats SIDE BY
  SIDE from a single fixed historical split (equity curve, max drawdown,
  per-bar unannualized Sharpe, win rate, avg win/loss) — always both
  together, since an in-sample-only result is not evidence the model
  works out of sample.`},{title:"ML / RL — ml.predict / rl.action",content:`ml.predict(modelId)                      rl.action(policyId)

  Reads a prediction from an ML model or RL policy trained in the 🧠 ML Lab
  panel (next to ⏱️ Backtest and 🎯 Optimize in the editor toolbar) — real
  models trained on real historical bars, not a stub. ML Lab trains two
  kinds of thing:

  Each comes in a CLASSICAL and a DEEP flavor, picked per model in the
  panel — not a global setting, and not GPU-gated: the classical options
  are legitimate first choices on any machine, not merely a fallback for
  underpowered ones.

  ML SIGNAL MODELS (ml.predict): gradient boosting / a real 2-hidden-layer
  neural net (MLP) / logistic-ridge (classical, scikit-learn), or an LSTM
  (deep, PyTorch) — trained on a standard technical feature set (returns
  over several lookbacks, rolling volatility, RSI, MACD histogram, EMA
  spread, volume ratio, bar range/position) to predict either next-H-bar
  DIRECTION (up/down) or RETURN. The LSTM is the one genuinely different
  capability: it sees a SLIDING WINDOW of the last ~20 bars' features, not
  just the current bar's snapshot, the way every classical option here
  does. ml.predict("modelId") returns a 0-1 probability for a direction
  model or a raw predicted return for a regression model, for the CURRENT
  bar. Neutral (0.5) until the model resolves.

  RL TRADING POLICIES (rl.action): a from-scratch tabular Q-learning agent
  (classical, numpy) or a Deep Q-Network (deep, PyTorch) — genuine
  reinforcement learning either way. The agent is never told the "right"
  action; it only ever sees a reward (mark-to-market P&L on the position
  its action implies, minus a small cost for flipping) from acting against
  the SAME historical bars the backtester replays, and learns purely from
  that via the standard Q-learning Bellman update across many training
  episodes. The DQN's real difference from tabular: it consumes the full
  continuous feature vector directly, with no quantile-binned state table
  to size — tabular's state space is a fixed 625 cells (4 features × 5
  bins), DQN's is unbounded. rl.action("policyId") returns the policy's
  greedy action for the current bar: -1 (short), 0 (flat), or 1 (long).
  Defaults to 0 until the policy resolves.

  TRAINING: every model/policy type splits bars CHRONOLOGICALLY (train =
  the first Train %, validate = the rest) — never shuffled, which would
  leak future bars into training the same way it would corrupt the
  backtester's in-sample/out-of-sample split. Every result is reported
  next to an honest baseline: ML shows validation accuracy/MAE against the
  naive majority-class/zero-change baseline; RL shows an episode-reward
  learning curve (proof it actually learned something across training, not
  a static number) plus the validated policy's held-out return against
  "always long" and "always flat." A model or policy that beats these
  baselines is doing something real; one that doesn't is visibly not,
  right there in the panel — deep models are not exempt from this and
  regularly don't beat a classical baseline on this much tabular data,
  which the panel shows plainly rather than hiding.

  EXECUTION MODEL: on the live chart, predictions/actions resolve in the
  background against a synchronous cache — 0.5/0 until the first fetch for
  that model/bar-range lands, then the panel's next re-render picks up the
  real value (same pattern plotimage/label image sources already use for
  async decodes). In the Backtest and Optimizer panels, the script is
  scanned for ml.predict("id")/rl.action("id") calls and their data is
  fetched UP FRONT before the replay runs, so a backtest never sees the
  neutral placeholder mid-run the way a fresh live-chart load briefly
  might.

  DEVICE: the LSTM/DQN types use PyTorch, picking a CUDA GPU automatically
  when the backend machine has one (torch.cuda.is_available()) and running
  correctly, just slower, on CPU otherwise — ML Lab's device badge reports
  which is actually in play before you train. If the backend doesn't have
  torch installed at all, those two options are simply disabled in the
  panel with an explanation; every classical option keeps working
  regardless, since none of them ever touch torch.

  EXAMPLE — gate an EMA-cross entry behind an ML model's confidence:
    fast = sma(close, 5)
    slow = sma(close, 20)
    p = ml.predict("ml_a1b2c3d4e5")
    if crossover(fast, slow) and p > 0.55 {
        model.confidence(p)
        model.longEntry("ml_gated")
    }
    if crossunder(fast, slow) {
        model.longExit("ml_gated")
    }

  EXAMPLE — trade an RL policy directly:
    a = rl.action("rl_f6a7b8c9d0")
    if a > 0 { model.longEntry("rl_policy") }
    if a <= 0 { model.longExit("rl_policy") }`},{title:"Confirmed-Only Multi-Timeframe Confluence — security()",content:`security(timeframe, source)
  OakScript's equivalent of Pine's request.security() — bare, not dotted,
  since OakScript drops Pine's namespaces everywhere else too (ta.sma ->
  sma, input.int -> input). Reads a HIGHER timeframe's last CONFIRMED
  (fully closed) value of source, aggregated purely from the bars already
  loaded for the current chart — no new fetch, no symbol argument (always
  the current chart's own symbol).

  CONFIRMED-ONLY IS THE WHOLE POINT: the value returned is always the
  most recently CLOSED higher-timeframe bucket — never the one still
  forming. A script reading the in-progress bucket would effectively see
  the future relative to its own bar-by-bar walk (repainting) — this
  never happens with security(). Non-repaint is enforced by returning NaN
  until the first higher-timeframe bucket has actually closed, then
  holding that value flat until the next bucket closes — the exact same
  "withhold with NaN until confirmed" idiom pivothigh()/pivotlow() already
  use elsewhere in this language, just triggered by a timeframe-bucket
  boundary instead of a fixed left/right bar window.

  - timeframe: one of "1s","5s","10s","30s","1m","5m","15m","30m","1h",
    "4h","1d","1w" (case-sensitive; anything else returns NaN and the
    validator flags an unrecognized literal before you even run it).
  - source: close/open/high/low aggregate like a real OHLC roll-up
    (close/derived expressions take the LAST value seen in the bucket,
    high takes the MAX, low takes the MIN, open takes the FIRST) — volume
    and any other derived expression also use "last value in the bucket",
    matching Pine's own security() behavior for computed expressions, NOT
    an implicit sum.
  - Requesting a timeframe the SAME AS or FINER than what's actually
    loaded (e.g. asking for "1m" on a chart loaded at "1m", or "30s" on a
    "1m" chart) is nonsensical — there's no finer data to downsample —
    and returns NaN for every bar rather than a misleading result.
  - Known limitation: the very first confirmed value can be built from a
    PARTIAL bucket if the loaded window starts mid-bucket (there's no
    backend fetch to go find the true bucket start) — this self-heals
    after the first full bucket and only ever affects the first 1-2
    confirmed values.

  EXAMPLE — only take a 1-minute crossover signal that agrees with the
  1-hour trend:
    fast = sma(close, 9)
    slow = sma(close, 21)
    htfClose = security("1h", close)
    htfTrendUp = close > htfClose
    buySig = crossover(fast, slow) and htfTrendUp
    if buySig {
        plotshape(bar_index, low, "Buy", "triangleup", "#22cc88")
    }
    plot(fast, "Fast", "#22cc88", 1)
    plot(slow, "Slow", "#ff4477", 1)
    plot(htfClose, "1H Close", "#22aaff", 1, "stepline")`}]}function dt(e,a){const t=e.title.toLowerCase(),o=e.content.toLowerCase();let r=0;for(const s of a){const l=t.includes(s),d=o.includes(s);if(!l&&!d)return 0;r+=l?6:1,t.startsWith(s)&&(r+=3)}return r}function Va(e){const a=Ua();e.replaceChildren(),e.classList.add("gd-osc");const t=document.createElement("div");t.className="gd-osc-bar";const o=document.createElement("input");o.type="search",o.className="gd-osc-search",o.placeholder="Search the reference — plot, hline, strategy, ring…",o.setAttribute("aria-label","Search the OakScript reference"),o.autocomplete="off",o.spellcheck=!1;const r=document.createElement("span");r.className="gd-osc-count",r.setAttribute("aria-live","polite"),t.append(o,r);const s=document.createElement("div");s.className="gd-osc-nav",s.setAttribute("aria-label","Reference sections");const l=document.createElement("div");l.className="gd-osc-body",e.append(t,s,l);const d=new Map;for(const c of a){const u=document.createElement("section");u.className="gd-osc-card",u.id=`gd-osc-${c.title.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`;const b=document.createElement("div");b.className="gd-osc-card-head";const m=document.createElement("b");m.textContent=c.title;const f=document.createElement("button");f.type="button",f.className="gd-osc-copy",f.textContent="Copy",f.title=`Copy the “${c.title}” section`,f.onclick=()=>{navigator.clipboard?.writeText(`${c.title}

${c.content}`).then(()=>{f.textContent="Copied",window.setTimeout(()=>{f.textContent="Copy"},1200)}).catch(()=>{f.textContent="No access",window.setTimeout(()=>{f.textContent="Copy"},1200)})},b.append(m,f);const y=document.createElement("pre");y.className="gd-osc-pre",y.textContent=c.content,u.append(b,y),d.set(c.title,u),l.appendChild(u);const x=document.createElement("button");x.type="button",x.className="gd-osc-chip",x.textContent=c.title,x.onclick=()=>{u.scrollIntoView({behavior:"smooth",block:"start"}),u.classList.remove("gd-osc-flash"),u.offsetWidth,u.classList.add("gd-osc-flash"),window.setTimeout(()=>u.classList.remove("gd-osc-flash"),1400)},s.appendChild(x)}function h(){const c=o.value.trim().toLowerCase(),u=c.split(/\s+/).filter(Boolean);let b=0;if(!u.length){for(const m of a){const f=d.get(m.title);f&&(f.hidden=!1),b++}r.textContent=`${a.length} sections · generated from the interpreter`;return}for(const m of a){const f=d.get(m.title);if(!f)continue;const y=dt(m,u)>0;f.hidden=!y,y&&b++}if(r.textContent=b===0?"No section matches — try a shorter word":`${b} of ${a.length} sections match “${o.value.trim()}”`,b>0&&c){const m=a.find(y=>dt(y,u)>0);(m?d.get(m.title):null)?.scrollIntoView({behavior:"smooth",block:"nearest"})}}o.addEventListener("input",h),o.addEventListener("keydown",c=>{c.key==="Escape"&&(c.stopPropagation(),o.value="",h()),c.key==="Enter"&&(c.preventDefault(),l.querySelector(".gd-osc-card:not([hidden])")?.scrollIntoView({behavior:"smooth",block:"start"}))}),h()}const qa=10010,ja=10100;let He=[];function we(e){He=[...He.filter(a=>a!==e&&a.isConnected),e],He.forEach((a,t)=>{a.style.zIndex=String(ja+t)})}let Ue=[];function _a(e){Ue=[...Ue.filter(a=>a!==e&&a.isConnected),e],Ue.forEach((a,t)=>{a.style.zIndex=String(qa+t)})}function Kr(e){e.addEventListener("pointerdown",()=>_a(e),!0)}function Xr(e,a){if(a.dataset.windowDrag==="1")return;a.dataset.windowDrag="1",a.style.touchAction="none";let t=null;const o=r=>{!t||r.pointerId!==t.pointerId||(a.hasPointerCapture?.(t.pointerId)&&a.releasePointerCapture(t.pointerId),t=null,a.style.cursor="")};a.addEventListener("pointerdown",r=>{if(r.button!==0||!r.isPrimary||Tt(e)||r.target?.closest('button, input, textarea, select, a, [contenteditable="true"]'))return;const l=e.getBoundingClientRect();t={pointerId:r.pointerId,offX:r.clientX-l.left,offY:r.clientY-l.top},e.style.transform="none",e.style.left=`${l.left}px`,e.style.top=`${l.top}px`,e.style.right="auto",e.style.bottom="auto",a.setPointerCapture?.(r.pointerId),a.style.cursor="grabbing",r.preventDefault()}),a.addEventListener("pointermove",r=>{if(!t||r.pointerId!==t.pointerId)return;const s=Math.max(4,window.innerWidth-e.offsetWidth-4),l=Math.max(4,window.innerHeight-e.offsetHeight-4);e.style.left=`${Math.max(4,Math.min(s,r.clientX-t.offX))}px`,e.style.top=`${Math.max(4,Math.min(l,r.clientY-t.offY))}px`}),a.addEventListener("pointerup",o),a.addEventListener("pointercancel",o)}const De=new WeakMap;function Tt(e){return De.has(e)}const Ya=["left","top","right","bottom","width","height","max-width","max-height","transform"];function Ka(e,a={}){a.exitFullscreen&&Tt(e)&&Xa(e),a.removeClasses?.length&&e.classList.remove(...a.removeClasses);for(const t of Ya)e.style.removeProperty(t);if(a.clearZIndex&&e.style.removeProperty("z-index"),a.clearStorage)for(const t of a.clearStorage)try{localStorage.removeItem(t)}catch{}a.defaults&&Object.assign(e.style,a.defaults)}function Xa(e){const a=De.get(e);return a?(De.delete(e),Object.assign(e.style,a),!1):(De.set(e,{left:e.style.left,top:e.style.top,width:e.style.width,height:e.style.height,maxHeight:e.style.maxHeight,borderRadius:e.style.borderRadius}),Object.assign(e.style,{left:"0px",top:"0px",width:"100vw",height:"100vh",maxHeight:"none",borderRadius:"0px"}),!0)}const ht=176,Qa=26,re=new Map;let fe=null;function Ja(){if(document.getElementById("window-dock-styles"))return;const e=document.createElement("style");e.id="window-dock-styles",e.textContent=`
    /* One dock material, one geometry. Each tile differs only by its accent,
       so the row is a single system rather than a set of unrelated buttons. */
    #window-dock {
      position: fixed; left: 12px; bottom: 0; z-index: 10090;
      display: none; align-items: flex-end; gap: 3px;
      height: ${Qa}px; max-width: calc(100vw - 24px);
      overflow-x: auto; scrollbar-width: none;
    }
    #window-dock::-webkit-scrollbar { display: none; }
    .window-dock-item {
      position: relative;
      flex: 0 0 ${ht}px; width: ${ht}px; height: 22px; margin: 0;
      --dock-accent: #b48cff;
    }
    .window-dock-tab {
      position: absolute; inset: 0; width: 100%; height: 22px; margin: 0; padding: 0 25px 0 9px;
      box-sizing: border-box; display: flex; align-items: center; justify-content: center; gap: 6px;
      border: 1px solid color-mix(in srgb, var(--dock-accent) 34%, transparent);
      border-bottom: none; border-radius: 8px 8px 0 0;
      color: color-mix(in srgb, var(--dock-accent) 28%, #eef4ff);
      background:
        linear-gradient(180deg, color-mix(in srgb, var(--dock-accent) 17%, transparent), transparent 72%),
        linear-gradient(180deg, rgba(12, 14, 28, 0.97), rgba(6, 7, 16, 0.99));
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.08),
        0 -1px 10px color-mix(in srgb, var(--dock-accent) 12%, transparent);
      cursor: pointer;
      font: 700 9.5px/1 Inter, system-ui, sans-serif; letter-spacing: 0.1em; text-transform: uppercase;
      transition: background 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease, color 0.15s ease;
    }
    /* The accent rail is the tile's identity mark — it continues the window's
       own colour instead of inventing a second one for the dock. */
    .window-dock-tab::before {
      content: ''; position: absolute; left: 0; top: 5px; bottom: 0; width: 2px;
      border-radius: 0 2px 2px 0; opacity: 0.85;
      background: linear-gradient(180deg, var(--dock-accent), transparent);
    }
    .window-dock-tab span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .window-dock-tab:hover {
      color: #fff;
      border-color: color-mix(in srgb, var(--dock-accent) 70%, transparent);
      background:
        linear-gradient(180deg, color-mix(in srgb, var(--dock-accent) 27%, transparent), transparent 74%),
        linear-gradient(180deg, rgba(16, 18, 36, 0.98), rgba(8, 9, 20, 0.99));
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.12),
        0 -2px 16px color-mix(in srgb, var(--dock-accent) 26%, transparent);
    }
    .window-dock-tab:focus-visible {
      outline: 1px solid color-mix(in srgb, var(--dock-accent) 80%, transparent);
      outline-offset: -2px;
    }
    .window-dock-close {
      position: absolute; right: 4px; top: 3px; width: 16px; height: 16px; padding: 0; margin: 0;
      display: flex; align-items: center; justify-content: center;
      border: 1px solid color-mix(in srgb, var(--dock-accent) 26%, transparent);
      border-radius: 50%;
      background: rgba(8, 9, 18, 0.86); color: rgba(255, 255, 255, 0.42);
      font: 700 9px/1 Inter, system-ui, sans-serif; cursor: pointer;
      opacity: 0.55;
      transition: opacity 0.15s ease, color 0.15s ease, border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
    }
    .window-dock-item:hover .window-dock-close,
    .window-dock-close:focus-visible { opacity: 1; }
    .window-dock-close:hover { color: #ff8ba7; border-color: rgba(255, 68, 119, 0.6); background: rgba(255, 68, 119, 0.14); box-shadow: 0 0 12px rgba(255, 68, 119, 0.22); }

    /* The field guide keeps the same tile, cut in the gold brand material. */
    .window-dock-item.gold { --dock-accent: #ffd43b; }
    .window-dock-tab.gold { color: #ffe9a6; }
    .window-dock-tab.gold:hover { color: #fff8dc; }
    .window-dock-tab .window-dock-icon {
      flex: 0 0 auto; width: 13px; height: 13px; border-radius: 50%;
      display: inline-flex; align-items: center; justify-content: center;
      background: color-mix(in srgb, var(--dock-accent) 26%, #0a0b16);
      color: #fff;
      font: italic 700 8px/1 Georgia, 'Times New Roman', serif;
      box-shadow:
        0 0 0 1px color-mix(in srgb, var(--dock-accent) 55%, transparent),
        0 0 7px color-mix(in srgb, var(--dock-accent) 24%, transparent);
      text-transform: none;
    }
    /* The Field Guide tab carries the same gold coin as its header mark. */
    .window-dock-tab.gold .window-dock-icon {
      background: radial-gradient(circle at 34% 24%, #fffdf0 0%, #ffed93 24%, #ffd43b 56%, #d7a011 80%);
      color: #2b1a00;
      box-shadow: 0 0 0 1px rgba(43, 26, 0, 0.3), 0 1px 4px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.9);
    }
  `,document.head.appendChild(e)}function Za(){return fe||(Ja(),fe=document.createElement("div"),fe.id="window-dock",document.body.appendChild(fe),fe)}function ze(){const e=Za();e.replaceChildren(...[...re].map(([a,t])=>er(a,t))),e.style.display=re.size>0?"flex":"none"}function er(e,a){const t=document.createElement("div");t.className=`window-dock-item${a.appearance?.gold?" gold":""}`,a.appearance?.accent&&t.style.setProperty("--dock-accent",a.appearance.accent);const o=document.createElement("button");if(o.type="button",o.className=`window-dock-tab${a.appearance?.gold?" gold":""}`,o.title=`Restore ${a.title}`,a.appearance?.icon){const l=document.createElement("span");l.className="window-dock-icon",l.textContent=a.appearance.icon,l.setAttribute("aria-hidden","true"),o.appendChild(l)}const r=document.createElement("span");r.textContent=a.title,o.appendChild(r),o.addEventListener("click",()=>Oe(e));const s=document.createElement("button");return s.type="button",s.className="window-dock-close",s.textContent="✕",s.title=`Close ${a.title}`,s.setAttribute("aria-label",`Close ${a.title}`),s.addEventListener("click",()=>tr(e)),t.append(o,s),t}function ct(e,a,t,o,r,s){re.has(e)||t.style.display==="none"||(re.set(e,{title:a,el:t,display:t.style.display,onRestore:o,onClose:r,appearance:s}),t.style.display="none",ze())}function Oe(e){const a=re.get(e);a&&(re.delete(e),a.el.style.display=a.display,ze(),a.onRestore?.())}function tr(e){const a=re.get(e);a&&(re.delete(e),a.el.style.display="none",ze(),a.onClose?.())}function pt(e){re.delete(e)&&ze()}function ar(e){return re.has(e)}const rr={nw:"nwse-resize",ne:"nesw-resize",sw:"nesw-resize",se:"nwse-resize"};function or(e,a){if(!a)return;const t=e.getBoundingClientRect();try{localStorage.setItem(a,JSON.stringify({left:Math.round(t.left),top:Math.round(t.top),width:Math.round(t.width),height:Math.round(t.height)}))}catch{}}function ir(e,a={}){if(e.dataset.windowGrips==="1")return;e.dataset.windowGrips="1";const t=a.minWidth??220,o=a.minHeight??140;["nw","ne","sw","se"].forEach(r=>{const s=document.createElement("div");s.className=`window-grip window-grip--${r}`,s.title="Drag to resize window",s.setAttribute("aria-label",`Resize window from ${r} corner`),Object.assign(s.style,{position:"absolute",top:r.startsWith("n")?"5px":"auto",bottom:r.startsWith("s")?"5px":"auto",left:r.endsWith("w")?"5px":"auto",right:r.endsWith("e")?"5px":"auto",width:"18px",height:"18px",cursor:rr[r],zIndex:"7",pointerEvents:"auto",touchAction:"none"}),s.addEventListener("mousedown",l=>{l.preventDefault(),l.stopPropagation();const d=e.getBoundingClientRect(),h=d.left,c=d.top,u=d.width,b=d.height,m=l.clientX,f=l.clientY;e.style.transform="none",e.style.left=`${h}px`,e.style.top=`${c}px`,e.style.width=`${u}px`,e.style.height=`${b}px`,e.style.right="auto",e.style.bottom="auto",e.style.maxWidth="none",e.style.maxHeight="none";const y=E=>{const L=E.clientX-m,C=E.clientY-f;let P=h,M=c,W=u,V=b;r.endsWith("e")?W=Math.max(t,Math.min(window.innerWidth-h-4,u+L)):(P=Math.max(4,Math.min(h+u-t,h+L)),W=h+u-P),r.startsWith("s")?V=Math.max(o,Math.min(window.innerHeight-c-4,b+C)):(M=Math.max(Yt(0),Math.min(c+b-o,c+C)),V=c+b-M),e.style.left=`${P}px`,e.style.top=`${M}px`,e.style.width=`${W}px`,e.style.height=`${V}px`},x=()=>{document.removeEventListener("mousemove",y),document.removeEventListener("mouseup",x),or(e,a.persistKey)};document.addEventListener("mousemove",y),document.addEventListener("mouseup",x)}),e.appendChild(s)})}const Je=new Map;function sr(e){e.panel&&(e.panel.dataset.windowResetId=e.id),Je.set(e.id,e)}function nr(){return Array.from(Je.values())}function lr(e){const a=Je.get(e);return a?(a.reset(),!0):!1}function Qr(){const e=window;e.__dafeWindowResetContract=()=>nr().map(({id:a,label:t,storageKeys:o})=>({id:a,label:t,storageKeys:o})),e.__dafeResetWindow=a=>lr(a)}const dr=e=>e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function ut(e,a){if(!a.length)return ye(e);const t=a.filter(Boolean).sort((r,s)=>s.length-r.length).map(dr).join("|");return t?e.split(new RegExp(`(${t})`,"ig")).map((r,s)=>s%2===1?`<mark class="gd-hit">${ye(r)}</mark>`:ye(r)).join(""):ye(e)}const St="dafe_guide_read_v1",Se="dafe-guide-master",Ve="dafe-guide-info";let gt=!1,J=null,Z=null,ge=null,Ye=null,Et=!1,K=null;function ve(){if(document.getElementById(lt))return;const e=document.createElement("style");e.id=lt,e.textContent=Ha,document.head.appendChild(e)}function mt(){try{const e=JSON.parse(localStorage.getItem(St)||"[]");return new Set(Array.isArray(e)?e.filter(a=>typeof a=="string"):[])}catch{return new Set}}function hr(e){try{localStorage.setItem(St,JSON.stringify([...e]))}catch{}}function cr(e){const a=e;if(!a)return!1;const t=a.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||a.isContentEditable}function pr(e){return Y.findIndex(a=>a.id===e)}class At{root;content;mode;topic="";searchInput=null;searchCount=null;railList=null;railProgress=null;railCount=null;headerTopic=null;progressBar=null;savedRect=null;constructor(a){ve(),this.mode=a,this.root=document.createElement("div"),this.root.className=`gd-window ${a==="master"?"gd-master":"gd-info"}`,this.root.dataset.windowResetId="field-guide",this.root.setAttribute("role","dialog"),this.root.setAttribute("aria-modal",a==="info"?"true":"false"),this.root.tabIndex=-1,this.root.innerHTML=this.chrome(),this.content=this.root.querySelector(".gd-content"),a==="master"?(this.searchInput=this.root.querySelector(".gd-search input"),this.searchCount=this.root.querySelector(".gd-search-count"),this.railList=this.root.querySelector(".gd-rail-list"),this.railProgress=this.root.querySelector(".gd-rail-progress i"),this.railCount=this.root.querySelector(".gd-rail-count"),this.searchInput?.addEventListener("input",()=>this.renderRail(this.searchInput?.value||"")),this.searchInput?.addEventListener("keydown",o=>{o.key==="ArrowDown"?(o.preventDefault(),this.railList?.querySelector(".gd-topic-btn")?.focus()):o.key==="Enter"?(o.preventDefault(),this.railList?.querySelector(".gd-topic-btn")?.click()):o.key==="Escape"&&this.searchInput?.value&&(o.preventDefault(),o.stopPropagation(),this.setSearch(""))}),this.railList?.addEventListener("keydown",o=>{if(o.key!=="ArrowDown"&&o.key!=="ArrowUp")return;const r=Array.from(this.railList?.querySelectorAll(".gd-topic-btn")??[]);if(!r.length)return;const s=r.indexOf(document.activeElement);o.preventDefault();const l=o.key==="ArrowDown"?Math.min(r.length-1,s+1):Math.max(0,s<=0?0:s-1);r[l]?.focus()})):this.headerTopic=this.root.querySelector("[data-gd-info-topic]"),this.progressBar=this.root.querySelector(".gd-progress i");const t=this.root.querySelector(".gd-head");this.bindDrag(t),this.bindChrome(),this.bindContent(),ir(this.root,{minWidth:a==="master"?620:540,minHeight:360}),this.content.addEventListener("scroll",()=>this.syncProgress(),{passive:!0}),this.root.addEventListener("pointerdown",()=>we(this.root),{passive:!0}),a==="info"&&(this.content.addEventListener("keydown",o=>{o.key==="Escape"&&(o.stopPropagation(),Be())}),this.root.addEventListener("keydown",o=>{if(o.key!=="Tab")return;const r=Array.from(this.root.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')).filter(h=>h.getClientRects().length>0);if(!r.length)return;const s=r[0],l=r[r.length-1],d=document.activeElement;o.shiftKey&&(d===s||d===this.root)?(o.preventDefault(),l.focus()):!o.shiftKey&&d===l&&(o.preventDefault(),s.focus())})),document.body.appendChild(this.root)}chrome(){return this.mode==="master"?`
        <header class="gd-head">
          <div class="gd-brand">
            <button type="button" class="gd-mark gd-mark-btn" data-gd-act="reset" title="Reset the guide to its beginning" aria-label="Reset the guide to its beginning">i</button>
            <div class="gd-brand-copy">
              <b>DAFE CHARTS GUIDE</b>
              <span>the complete operator’s manual — every window, feature and workflow</span>
            </div>
          </div>
          <div class="gd-head-right">
            <span class="gd-mode-pill">Master guide</span>
            <button type="button" class="gd-hbtn" data-gd-act="min" title="Minimize guide" aria-label="Minimize guide">−</button>
            <button type="button" class="gd-hbtn" data-gd-act="fullscreen" title="Fullscreen" aria-label="Toggle fullscreen">⛶</button>
            <button type="button" class="gd-hbtn close" data-gd-act="close" title="Close the guide" aria-label="Close the guide">✕</button>
          </div>
        </header>
        <div class="gd-shell">
          <aside class="gd-rail" aria-label="Guide topics">
            <div class="gd-search">
              <input type="search" placeholder="Search the guide…" aria-label="Search the guide" autocomplete="off" spellcheck="false" aria-describedby="gd-search-count">
              <kbd>/</kbd>
            </div>
            <div class="gd-search-count" id="gd-search-count" aria-live="polite"></div>
            <div class="gd-rail-list"></div>
            <div class="gd-rail-foot">
              <div class="gd-rail-progress"><i></i></div>
              <span class="gd-rail-count">0 of ${Y.length} topics opened</span>
            </div>
          </aside>
          <main class="gd-main">
            <div class="gd-progress"><i></i></div>
            <div class="gd-content" tabindex="0"></div>
          </main>
        </div>`:`
      <header class="gd-head">
        <div class="gd-brand">
          <button type="button" class="gd-mark lg gd-mark-btn" data-gd-act="master-reset" title="Open the master guide at its beginning" aria-label="Open the master guide at its beginning">i</button>
          <div class="gd-brand-copy">
            <b>FIELD GUIDE</b>
            <span data-gd-info-topic>Window guide</span>
          </div>
        </div>
        <div class="gd-head-right">
          <span class="gd-mode-pill">Window guide</span>
          <button type="button" class="gd-hbtn" data-gd-act="min" title="Minimize field guide" aria-label="Minimize field guide">−</button>
          <button type="button" class="gd-hbtn" data-gd-act="fullscreen" title="Fullscreen" aria-label="Toggle fullscreen">⛶</button>
          <button type="button" class="gd-hbtn close" data-gd-act="close" title="Close" aria-label="Close the field guide">✕</button>
        </div>
      </header>
      <div class="gd-info-bar">
        <b>IN THIS WINDOW</b><span class="sep">·</span>
        <span class="gd-info-topic">every control, workflow and hint</span><span class="sep">·</span>
        <span>identical chapters to the master guide</span>
      </div>
      <main class="gd-main">
        <div class="gd-progress"><i></i></div>
        <div class="gd-content" tabindex="0"></div>
      </main>`}bindChrome(){this.root.querySelectorAll("[data-gd-act]").forEach(a=>{a.addEventListener("click",t=>{t.stopPropagation();const o=a.dataset.gdAct;o==="close"&&this.close(),o==="min"&&this.minimize(),o==="reset"&&this.reset(),o==="master-reset"&&gr(),o==="fullscreen"&&this.toggleFull()})})}bindContent(){this.content.addEventListener("click",a=>{const t=a.target,o=t.closest("[data-gd-jump]");if(o){this.content.querySelector(`#${CSS.escape(o.dataset.gdJump||"")}`)?.scrollIntoView({behavior:"smooth",block:"start"});return}const r=t.closest("[data-gd-topic-link]");if(r?.dataset.gdTopicLink){this.show(r.dataset.gdTopicLink);return}const s=t.closest("[data-gd-open-window]");if(s?.dataset.gdOpenWindow){const l=s.dataset.gdOpenWindow,d=s.dataset.gdPanel;wr(),window.setTimeout(()=>{document.dispatchEvent(new CustomEvent(Na,{detail:{id:l,panel:d}}))},0)}})}bindDrag(a){let t=!1,o=0,r=0;a.addEventListener("pointerdown",l=>{if(l.target.closest("button, input, a, select")||this.root.classList.contains("gd-full"))return;t=!0;const d=this.root.getBoundingClientRect();o=l.clientX-d.left,r=l.clientY-d.top,this.root.style.transform="none",this.root.style.left=`${d.left}px`,this.root.style.top=`${d.top}px`,this.root.style.right="auto",this.root.style.bottom="auto",a.setPointerCapture?.(l.pointerId),l.preventDefault()}),a.addEventListener("pointermove",l=>{if(!t)return;const d=this.root.offsetWidth;this.root.style.left=`${Math.max(4,Math.min(window.innerWidth-d-4,l.clientX-o))}px`,this.root.style.top=`${Math.max(4,Math.min(window.innerHeight-40,l.clientY-r))}px`});const s=l=>{t&&(t=!1,a.releasePointerCapture?.(l.pointerId))};a.addEventListener("pointerup",s),a.addEventListener("pointercancel",s)}toggleFull(){if(this.savedRect){Object.assign(this.root.style,this.savedRect),this.savedRect=null,this.root.classList.remove("gd-full");return}this.savedRect={left:this.root.style.left,top:this.root.style.top,width:this.root.style.width,height:this.root.style.height,transform:this.root.style.transform},this.root.classList.add("gd-full"),Object.assign(this.root.style,{left:"0px",top:"0px",width:"100vw",height:"100vh",transform:"none"})}syncProgress(){if(!this.progressBar)return;const a=this.content.scrollHeight-this.content.clientHeight,t=a>4?Math.min(100,this.content.scrollTop/a*100):0;this.progressBar.style.width=`${t.toFixed(2)}%`}show(a){const t=Ee(a)||Y[0];if(!t)return;this.topic=t.id;const o=mt();!o.has(t.id)&&(o.add(t.id),hr(o));const s=pr(t.id),l=Y[s-1]||null,d=Y[s+1]||null,h=(t.related||[]).map(c=>Ee(c)).filter(c=>!!c);if(this.content.innerHTML=Fa(t,{compact:this.mode==="info",read:!0,position:`${String(s+1).padStart(2,"0")} / ${String(Y.length).padStart(2,"0")}`,prev:l,next:d,related:h,hideCta:Et&&t.cta?.windowId!=="synthetic"}),Ga(this.content,t),this.hydrateMounts(),this.content.scrollTop=0,this.syncProgress(),this.root.style.setProperty("--gd-accent",t.accent),this.root.setAttribute("aria-label",`DAFE Charts Guide — ${t.title}`),this.mode==="info"&&this.headerTopic){this.headerTopic.textContent=`${t.title} · ${t.tagline}`;const c=this.root.querySelector(".gd-info-bar .gd-info-topic");c&&(c.textContent=`${t.title} · ${t.sections.length} chapters`)}this.mode==="master"&&(this.updateRail(),this.renderRail(this.searchInput?.value||""),this.content.focus({preventScroll:!0}))}hydrateMounts(){this.content.querySelectorAll("[data-gd-mount]").forEach(a=>{a.dataset.gdMount==="oakscript-docs"&&Va(a)})}updateRail(){const a=mt();this.railProgress&&(this.railProgress.style.width=`${a.size/Y.length*100}%`),this.railCount&&(this.railCount.textContent=`${a.size} of ${Y.length} topics opened`)}renderRail(a){const t=this.railList;if(!t)return;t.replaceChildren();const o=a.trim(),r=o.toLowerCase().split(/\s+/).filter(Boolean),s=(l,d,h)=>{const c=document.createElement("button");c.type="button",c.className=`gd-topic-btn${l.id===this.topic?" active":""}`,c.dataset.topic=l.id,c.style.setProperty("--glyph",l.accent),c.innerHTML=`
        <span class="gd-topic-glyph" aria-hidden="true">${ye(l.glyph)}</span>
        <span class="gd-topic-text">
          <b>${ut(l.short,r)}</b>
          <small>${ut(d||l.tagline,r)}</small>
        </span>`,c.addEventListener("click",()=>{this.show(l.id),h&&requestAnimationFrame(()=>{this.content.querySelector(`#${CSS.escape(h)}`)?.scrollIntoView({behavior:"smooth",block:"start"})})}),t.appendChild(c)};if(o){const l=Pa(o),d=l.reduce((c,u)=>c+u.sections.length,0);if(this.searchCount&&(this.searchCount.textContent=l.length?`${l.length} topic${l.length===1?"":"s"} · ${d} chapter${d===1?"":"s"} — Enter opens the top hit`:`No matches for “${o}”`),!l.length){const c=document.createElement("div");c.className="gd-empty";const u=document.createElement("div");u.textContent=`No guide entry matches “${o}”.`;const b=document.createElement("div");b.className="gd-empty-hint",b.textContent="Try one of these:";const m=document.createElement("div");m.className="gd-empty-chips";for(const f of["docs","costs","regime","holdout","hotkeys","save"]){const y=document.createElement("button");y.type="button",y.className="gd-empty-chip",y.textContent=f,y.onclick=()=>this.setSearch(f),m.appendChild(y)}c.append(u,b,m),t.appendChild(c);return}const h=document.createElement("div");h.className="gd-group-label",h.textContent=`${l.length} result${l.length===1?"":"s"}`,t.appendChild(h);for(const c of l)s(c.topic,c.sections[0],c.sectionIds[0]);return}this.searchCount&&(this.searchCount.textContent=`${Y.length} topics · press / to search`);for(const l of Da){const d=Y.filter(c=>c.group===l);if(!d.length)continue;const h=document.createElement("div");h.className="gd-group-label",h.textContent=l,t.appendChild(h);for(const c of d)s(c)}}setSearch(a){this.searchInput&&(this.searchInput.value=a),this.renderRail(a),this.searchInput?.focus({preventScroll:!0})}minimize(){if(this.mode==="master"){ct(Se,"DAFE Charts Guide",this.root,void 0,()=>this.close(),{gold:!0,icon:"i",accent:"#ffd43b"});return}ct(Ve,"Field Guide",this.root,()=>{K&&(K.classList.add("on"),we(K)),document.body.classList.add("gd-modal-open"),we(this.root),this.content.focus({preventScroll:!0})},()=>this.close(),{gold:!0,icon:"i",accent:"#ffd43b"}),K?.classList.remove("on"),document.body.classList.remove("gd-modal-open"),ge?.isConnected&&ge.getClientRects().length>0?ge.focus({preventScroll:!0}):document.activeElement?.blur()}resetFrame(){this.savedRect=null,Ka(this.root,{removeClasses:["gd-full"]})}prepareForOpen(){this.resetFrame(),this.content.scrollTop=0}minimizeToDock(){this.minimize()}reset(){this.mode==="master"&&(this.resetFrame(),this.searchInput&&(this.searchInput.value=""),this.show(Y[0]?.id||"welcome"),this.content.scrollTop=0,this.renderRail(""))}open(){this.mode==="master"?Oe(Se):Oe(Ve),this.root.style.removeProperty("display"),this.root.classList.add("on"),we(this.root),this.content.scrollTop=0,this.content.focus({preventScroll:!0})}close(){this.mode==="master"?pt(Se):pt(Ve),this.root.classList.remove("on"),this.root.style.display="none",this.mode==="info"&&(K?.classList.remove("on"),document.body.classList.remove("gd-modal-open")),this.content.scrollTop=0,this.resetFrame(),this.mode==="master"&&(this.searchInput&&(this.searchInput.value=""),this.topic=Y[0]?.id||"welcome");const a=this.mode==="info"?ge:Ye;if(this.mode==="info"?ge=null:Ye=null,a?.isConnected&&a.getClientRects().length>0)a.focus({preventScroll:!0});else{const t=document.activeElement;t&&this.root.contains(t)&&t.blur()}}isOpen(){return this.root.classList.contains("on")}}function ur(){return K||(ve(),K=document.createElement("div"),K.className="gd-scrim",K.addEventListener("click",()=>fr()),document.body.appendChild(K),K)}function $t(e,a={}){ve();const t=ge,o=document.activeElement instanceof HTMLElement?document.activeElement:null;Be(),J||(J=new At("master")),ar(Se)&&Oe(Se),Ye=[t,o].find(s=>s?.isConnected&&s.getClientRects().length>0)||null,a.reset?J.reset():J.show(e||(J.isOpen()?J.topic:Y[0]?.id||"welcome")),J.open()}function gr(){$t(void 0,{reset:!0})}function mr(e){const a=Ee(e);if(!a)return;ve();const t=document.getElementById("regime-method-menu");t&&(t.style.display="none"),document.getElementById("regime-suggest-method")?.setAttribute("aria-expanded","false"),ur(),Z||(Z=new At("info")),ge=document.activeElement instanceof HTMLElement?document.activeElement:null,Z.prepareForOpen(),Z.show(a.id),Z.open(),document.body.classList.add("gd-modal-open"),K&&(K.classList.add("on"),we(K)),we(Z.root)}function Be(){if(Z){Z.close();return}K?.classList.remove("on"),document.body.classList.remove("gd-modal-open")}function br(){J?.resetFrame(),Z?.resetFrame()}sr({id:"field-guide",label:"Field Guide",storageKeys:[],reset:br});function fr(){Z?.isOpen()&&Z.minimizeToDock()}const Rt="dafe_guide_buttons";function yr(){try{return localStorage.getItem(Rt)!=="0"}catch{return!0}}function Ct(e=yr()){document.body.classList.toggle("guide-buttons-off",!e)}function Jr(e){try{localStorage.setItem(Rt,e?"1":"0")}catch{}Ct(e)}function wr(){J?.close(),Be()}function Le(e,a,t={}){if(!e)return null;ve();const o=Ee(a);if(!o||e.querySelector(`.dafe-info-btn[data-guide-topic="${a}"]`))return null;const r=document.createElement("span");r.className=`dafe-info-slot${t.slotClass?` ${t.slotClass}`:""}`,t.fixed&&r.setAttribute("data-guide-fixed","");const s=document.createElement("button");s.type="button",s.className="dafe-info-btn",s.dataset.guideTopic=a,s.title=t.title||`Field guide — ${o.title}: every control explained`,s.setAttribute("aria-label",s.title),s.setAttribute("aria-haspopup","dialog");const l=document.createElement("span");l.className="dafe-info-coin",l.setAttribute("aria-hidden","true");const d=document.createElement("span");d.className="dafe-info-glyph",d.textContent="i",l.appendChild(d),s.appendChild(l),s.addEventListener("click",u=>{u.preventDefault(),u.stopPropagation(),mr(a)});const h=e.querySelector('#settings-close, #vp-settings-close, #advisor-close, #news-close, [title="Close"]'),c=t.before??(h&&h.parentElement===e?h:null);return c?.parentElement?c.parentElement.insertBefore(r,c):e.appendChild(r),r.appendChild(s),s}function Zr(e={}){if(gt)return;gt=!0,Et=!!e.standalone,ve(),Ct();const a=d=>document.querySelector(d),t=a("#settings-header");Le(t,"settings",{before:a("#settings-close"),title:"Field guide — Settings"});const o=a("#advisor-panel .advisor-header");Le(o,"advisor",{before:a("#advisor-close"),title:"Field guide — Trade Advisor"});const r=a("#vp-settings-header");Le(r,"vp",{before:a("#vp-settings-close"),title:"Field guide — Volume Profile & Bars"});const s=a(".controls-menu-head");Le(s,"deck",{title:"Field guide — Control Deck",fixed:!0}),a("#settings-guide")?.addEventListener("click",d=>{d.preventDefault(),d.stopPropagation(),$t("welcome")}),document.addEventListener("keydown",d=>{if((J?.isOpen()??!1)||(Z?.isOpen()??!1)){if(d.key==="Escape"){const c=d.target;if(c instanceof HTMLInputElement&&c.closest(".gd-search")&&c.value||c?.closest(".gd-osc"))return;d.preventDefault(),d.stopPropagation(),Z?.isOpen()?Be():J?.close();return}if(d.key==="/"&&J?.isOpen()&&!cr(d.target)){d.preventDefault();const c=J.root.querySelector(".gd-search input");c?.focus(),c?.select()}}},!0)}function k(e){return String(e).replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]||a)}function Pe(e,a){if(!Number.isFinite(e))return"—";if(a==="pct")return`${e>=0?"+":""}${e.toFixed(2)}%`;if(a==="pp")return`${e>=0?"+":""}${e.toFixed(2)} pp`;if(a==="money")return`${e<0?"−":""}$${Math.abs(e).toLocaleString(void 0,{minimumFractionDigits:2,maximumFractionDigits:2})}`;const t=Math.abs(e),o=t>=1e3?t.toLocaleString(void 0,{maximumFractionDigits:1}):t>=10?t.toFixed(2):t.toFixed(3);return`${e<0?"−":""}${o}`}function Ze(e,a,t=Math.abs(e)||1){const o=Math.abs(t)||Math.abs(e)||1,r=o/4,s=r>=1?0:r>=.1?1:r>=.01?2:r>=.001?3:4;if(a==="pct")return`${e>=0?"+":""}${e.toFixed(s)}%`;if(a==="pp")return`${e>=0?"+":""}${e.toFixed(s)} pp`;if(a==="money"){const l=Math.abs(e),d=e<0?"−":"";return l>=1e6?`${d}$${(l/1e6).toFixed(Math.min(3,Math.max(0,Math.ceil(-Math.log10(o/1e6))+1)))}M`:l>=1e3&&o>=1e3?`${d}$${(l/1e3).toFixed(Math.min(3,Math.max(0,Math.ceil(-Math.log10(o/1e3))+1)))}k`:`${d}$${l.toLocaleString(void 0,{minimumFractionDigits:s,maximumFractionDigits:s})}`}return e.toFixed(s)}function eo(e,a,t){return Ze(e,"money",t-a)}function It(e,a){const t=e.filter(Number.isFinite),o=Number.isFinite(a)?[a]:[];let r=Math.min(...o,...t),s=Math.max(...o,...t);(!Number.isFinite(r)||!Number.isFinite(s))&&(r=-1,s=1),s===r&&(s=r+Math.max(1,Math.abs(r)*.25),r-=Math.max(1,Math.abs(r)*.25));const l=(s-r)*.08;return{lo:r-l,hi:s+l}}function bt(e,a,t){let o="",r=!1;for(let s=0;s<e.length;s++){const l=e[s];if(l===null||!Number.isFinite(l)){r=!1;continue}o+=`${r?"L":"M"}${a(s).toFixed(2)},${t(l).toFixed(2)}`,r=!0}return o}function vr(e,a){const r={l:60,r:18,t:18,b:34},s=760-r.l-r.r,l=300-r.t-r.b,d=e.series.flatMap(S=>S.values).filter(S=>S!==null&&Number.isFinite(S)),{lo:h,hi:c}=It(d,e.baseline),u=Math.max(2,...e.series.map(S=>S.values.length)),b=S=>r.l+S/Math.max(1,u-1)*s,m=S=>r.t+(c-S)/(c-h)*l,f=m(0);let y="";for(let S=0;S<=4;S++){const N=h+(c-h)*(S/4),Q=m(N);y+=`<line x1="${r.l}" y1="${Q.toFixed(1)}" x2="${760-r.r}" y2="${Q.toFixed(1)}" class="grid"/>`,y+=`<text x="${r.l-8}" y="${(Q+3).toFixed(1)}" class="axis" text-anchor="end">${k(Ze(N,e.format,c-h))}</text>`}const x=h<0&&c>0?`<line x1="${r.l}" y1="${f.toFixed(1)}" x2="${760-r.r}" y2="${f.toFixed(1)}" class="zero"/>`:"",E=S=>`lg-${a}-${S}`,L=e.series.map((S,N)=>S.fill?`<linearGradient id="${E(N)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${k(S.accent)}" stop-opacity=".30"/><stop offset="100%" stop-color="${k(S.accent)}" stop-opacity="0"/></linearGradient>`:"").join(""),C=e.series.map((S,N)=>{if(!S.fill)return"";const Q=bt(S.values,b,m);return Q?`<path d="${Q}L${b(S.values.length-1).toFixed(2)},${f.toFixed(2)}L${b(0).toFixed(2)},${f.toFixed(2)}Z" fill="url(#${E(N)})"/>`:""}).join(""),P=e.series.map(S=>`<path d="${bt(S.values,b,m)}" fill="none" stroke="${k(S.accent)}" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"${S.dashed?' stroke-dasharray="5 4"':""}/>`).join(""),M=e.series.map(S=>{let N=-1;for(let z=S.values.length-1;z>=0;z--)if(S.values[z]!==null&&Number.isFinite(S.values[z])){N=z;break}if(N<0)return null;const Q=S.values[N];return{last:N,v:Q,accent:S.accent,x:b(N),y:m(Q),ly:m(Q)-7,rightEdge:b(N)>760-r.r-56}}).filter(S=>S!==null).sort((S,N)=>S.ly-N.ly);let W=r.t+9;for(const S of M)S.ly=Math.max(S.ly,W),W=S.ly+11;let V=r.t+l-2;for(let S=M.length-1;S>=0;S--)M[S].ly=Math.min(M[S].ly,V),V=M[S].ly-11;const X=M.map(S=>`<circle cx="${S.x.toFixed(1)}" cy="${S.y.toFixed(1)}" r="3.2" fill="${k(S.accent)}"/><line x1="${S.x.toFixed(1)}" y1="${(S.y-2).toFixed(1)}" x2="${(S.x+(S.rightEdge?-5:5)).toFixed(1)}" y2="${(S.ly+2).toFixed(1)}" stroke="${k(S.accent)}" stroke-opacity=".35"/><text x="${(S.rightEdge?S.x-8:S.x+8).toFixed(1)}" y="${S.ly.toFixed(1)}" text-anchor="${S.rightEdge?"end":"start"}" class="endlabel" fill="${k(S.accent)}">${k(Pe(S.v,e.format))}</text>`).join(""),te=e.xLabels??["start","","end"],oe=[0,.5,1].map((S,N)=>`<text x="${(r.l+S*s).toFixed(1)}" y="288" class="axis" text-anchor="${N===0?"start":N===2?"end":"middle"}">${k(te[N]??"")}</text>`).join("");return`<svg viewBox="0 0 760 300" role="img" class="chart">
    <defs>${L}</defs>${y}${x}${C}${P}${X}${oe}
  </svg>`}function xr(e){if(e.horizontal??e.bars.length>6){const C={l:200,r:74,t:8,b:8},P=e.bars.map(z=>z.label.length>34?`${z.label.slice(0,33)}…`:z.label),M=Math.max(6,...P.map(z=>z.length));C.l=Math.max(64,Math.min(238,Math.round(M*5.8+24)));const W=C.l+10,V=Math.max(120,e.bars.length*26+C.t+C.b),X=760-W-C.r,te=Math.max(1e-9,...e.bars.map(z=>Math.abs(z.value))),oe=e.bars.some(z=>z.value<0),S=W+(oe?X*.5:0),N=(oe?X*.5-2:X-2)/te,Q=e.bars.map((z,ie)=>{const he=C.t+ie*26,ce=Math.max(1,Math.abs(z.value)*N),xe=z.value<0?S-ce:S,be=z.accent??(z.value>=0?"#2dffb3":"#ff6b8b");return`<text x="${C.l-4}" y="${he+26/2+3}" class="rowlabel" text-anchor="end">${k(P[ie])}</text><rect x="${xe.toFixed(1)}" y="${he+6}" width="${ce.toFixed(1)}" height="14" rx="2" fill="${k(be)}" fill-opacity=".82"/><text x="${(760-C.r+6).toFixed(1)}" y="${he+26/2+3}" class="value" fill="${k(be)}">${k(Pe(z.value,e.format))}</text>`}).join("");return`<svg viewBox="0 0 760 ${V}" role="img" class="chart"><line x1="${S.toFixed(1)}" y1="${C.t}" x2="${S.toFixed(1)}" y2="${V-C.b}" class="zero"/>${Q}</svg>`}const t=760,o=280,r={l:58,r:14,t:22,b:48},s=t-r.l-r.r,l=o-r.t-r.b,d=e.bars.map(E=>E.value).concat(e.baseline??0),{lo:h,hi:c}=It(d,e.baseline),u=E=>r.t+(c-E)/(c-h)*l,b=s/Math.max(1,e.bars.length),m=Math.min(54,b*.58),f=u(0);let y="";for(let E=0;E<=4;E++){const L=h+(c-h)*(E/4),C=u(L);y+=`<line x1="${r.l}" y1="${C.toFixed(1)}" x2="${t-r.r}" y2="${C.toFixed(1)}" class="grid"/><text x="${r.l-8}" y="${(C+3).toFixed(1)}" class="axis" text-anchor="end">${k(Ze(L,e.format,c-h))}</text>`}const x=e.bars.map((E,L)=>{const C=r.l+b*L+(b-m)/2,P=Math.min(u(E.value),f),M=Math.max(1,Math.abs(u(E.value)-f)),W=E.accent??(E.value>=0?"#2dffb3":"#ff6b8b"),V=L===0?"start":L===e.bars.length-1?"end":"middle",X=L===0?r.l+1:L===e.bars.length-1?t-r.r-1:C+m/2;return`<rect x="${C.toFixed(1)}" y="${P.toFixed(1)}" width="${m.toFixed(1)}" height="${M.toFixed(1)}" rx="2" fill="${k(W)}" fill-opacity=".82"/><text x="${(C+m/2).toFixed(1)}" y="${(E.value>=0?P-6:P+M+14).toFixed(1)}" class="value" text-anchor="middle" fill="${k(W)}">${k(Pe(E.value,e.format))}</text><text x="${X.toFixed(1)}" y="${o-24}" class="rowlabel" text-anchor="${V}">${k(E.label.slice(0,14))}</text>`}).join("");return`<svg viewBox="0 0 ${t} ${o}" role="img" class="chart">${y}<line x1="${r.l}" y1="${f.toFixed(1)}" x2="${t-r.r}" y2="${f.toFixed(1)}" class="zero"/>${x}</svg>`}function kr(e){const o={l:44,r:14,t:e.marker?50:24,b:42},r=760-o.l-o.r,s=280-o.t-o.b,l=Math.max(1,...e.bins.map(y=>y.count)),d=r/Math.max(1,e.bins.length),h=Math.min(52,d*.7),c=e.accent??"#7ce8ff";let u="";const b=Math.min(l,4);for(let y=0;y<=b;y++){const x=Math.round(l*y/b),E=o.t+s-x/l*s;u+=`<line x1="${o.l}" y1="${E.toFixed(1)}" x2="${760-o.r}" y2="${E.toFixed(1)}" class="grid"/><text x="${o.l-8}" y="${(E+3).toFixed(1)}" class="axis" text-anchor="end">${x}</text>`}const m=e.bins.map((y,x)=>{const E=y.count/l*s,L=o.l+d*x+(d-h)/2,C=y.count===l&&y.count>0?c:"rgba(124,232,255,.42)",P=x===0?"start":x===e.bins.length-1?"end":"middle",M=x===0?o.l:x===e.bins.length-1?760-o.r:L+h/2;return`<rect x="${L.toFixed(1)}" y="${(o.t+s-E).toFixed(1)}" width="${h.toFixed(1)}" height="${Math.max(1,E).toFixed(1)}" rx="2" fill="${k(C)}"/>`+(y.count>0?`<text x="${(L+h/2).toFixed(1)}" y="${(o.t+s-E-5).toFixed(1)}" class="value" text-anchor="middle">${y.count}</text>`:"")+`<text x="${M.toFixed(1)}" y="258" class="axis" text-anchor="${P}">${k(y.label)}</text>`}).join(""),f=e.marker&&e.marker.index>=0&&e.marker.index<e.bins.length?(()=>{const y=o.l+d*e.marker.index+d/2,x=o.t-16,E=Math.min(760-o.r-4,Math.max(o.l+2,y+5)),L=E>760/2?"end":"start",C=L==="end"?E-10:E;return`<line x1="${y.toFixed(1)}" y1="${o.t}" x2="${y.toFixed(1)}" y2="${o.t+s}" stroke="#ffd43b" stroke-width="1.4" stroke-dasharray="3 3"/><text x="${C.toFixed(1)}" y="${x}" text-anchor="${L}" class="endlabel" fill="#ffd43b">${k(e.marker.label)}</text>`})():"";return`<svg viewBox="0 0 760 280" role="img" class="chart">${u}${m}${f}</svg>`}function Tr(e){const t={l:8,r:8,t:10},o=760-t.l-t.r,r=e.parts.reduce((u,b)=>u+Math.max(0,b.value),0);if(r<=0)return`<svg viewBox="0 0 760 90" class="chart"><text x="${760/2}" y="48" class="axis" text-anchor="middle">No composition data</text></svg>`;let s=t.l;const l=e.parts.map(u=>{const b=Math.max(0,u.value)/r*o,m=`<rect x="${s.toFixed(1)}" y="${t.t}" width="${Math.max(.5,b).toFixed(1)}" height="26" rx="3" fill="${k(u.accent)}" fill-opacity=".88"/>`;return s+=b,m}).join(""),d=52+e.parts.length*22,h=Math.max(16,Math.floor(540/5.6)),c=e.parts.map((u,b)=>{const m=54+b*22,f=r>0?Math.max(0,u.value)/r*100:0,y=u.label.length>h?`${u.label.slice(0,h-1)}…`:u.label;return`<rect x="${t.l}" y="${m-9}" width="8" height="8" rx="2" fill="${k(u.accent)}"/><text x="${t.l+14}" y="${m}" class="rowlabel">${k(y)}</text><text x="${760-t.r}" y="${m}" class="value" text-anchor="end">${k(String(u.value))} · ${f.toFixed(1)}%</text>`}).join("");return`<svg viewBox="0 0 760 ${d}" role="img" class="chart">${l}${c}</svg>`}function Sr(e){const s=680/Math.max(1,e.bars.length),l=13,d=e.bars.map((h,c)=>{const u=Math.max(0,Math.min(1,h.normalized)),b=14+u*184,m=40+s*c+s*.22,f=Math.min(40,s*.5),y=226-b,x=h.accent??(u>=.5?"#2dffb3":"#ff6b8b"),E=h.label.length>15?`${h.label.slice(0,14)}…`:h.label;return`<polygon points="${m},${y} ${m+l},${y-l} ${m+f+l},${y-l} ${m+f},${y}" fill="${k(x)}" fill-opacity=".40"/><polygon points="${m+f},${y} ${m+f+l},${y-l} ${m+f+l},${226-l} ${m+f},226" fill="${k(x)}" fill-opacity=".22"/><rect x="${m}" y="${y.toFixed(1)}" width="${f}" height="${b.toFixed(1)}" fill="${k(x)}" fill-opacity=".82"/><rect x="${m}" y="${(y-3).toFixed(1)}" width="${f}" height="3" fill="${k(x)}"/><text x="${(m+f/2+l/2).toFixed(1)}" y="${(y-l-8).toFixed(1)}" class="value" text-anchor="middle" fill="${k(x)}">${k(h.value)}</text><text x="${(m+f/2+l/2).toFixed(1)}" y="250" class="axis" text-anchor="middle">${k(E)}</text>`}).join("");return`<svg viewBox="0 0 760 280" role="img" class="chart">
    <line x1="28" y1="226" x2="740" y2="226" class="zero"/>
    <line x1="28" y1="${226-l}" x2="740" y2="${226-l}" class="grid"/>
    ${d}
  </svg>`}function Er(e,a){const t=e.kind==="line"?`<div class="legend">${e.series.map(r=>`<span><i style="background:${k(r.accent)}"></i>${k(r.name)}</span>`).join("")}</div>`:"",o=e.kind==="line"?vr(e,a):e.kind==="bars"?xr(e):e.kind==="histogram"?kr(e):e.kind==="composition"?Tr(e):Sr(e);return`<figure class="visual wide">
    <figcaption><b>${k(e.title)}</b>${e.subtitle?`<span>${k(e.subtitle)}</span>`:""}</figcaption>
    ${t}
    ${o}
    ${e.note?`<p class="vnote">${k(e.note)}</p>`:""}
  </figure>`}function Ar(e){const a=e.accent??"#7ce8ff",t=e.score!==void 0&&Number.isFinite(e.score)?`<div class="gauge"><i style="width:${(Math.max(0,Math.min(1,e.score))*100).toFixed(1)}%;background:${k(a)}"></i></div>`+(e.scoreLabel?`<div class="gaugelabel">${k(e.scoreLabel)}</div>`:""):"";return`<div class="metric">
    <div class="label">${k(e.label)}</div>
    <div class="value" style="color:${k(a)}">${k(e.value)}</div>
    ${e.detail?`<div class="detail">${k(e.detail)}</div>`:""}
    ${t}
  </div>`}function $r(e){const a=e.label??{danger:"RISK",warn:"WATCH",good:"GOOD",info:"INFO"}[e.severity]??"INFO";return`<div class="review-line ${e.severity}"><b>${k(a)}</b>${k(e.text)}</div>`}function Rr(e,a){if(e.kind==="metrics")return`<section class="block"><h2>${k(e.title)}</h2>
      <div class="metrics">${e.metrics.map(Ar).join("")}</div>
      ${e.note?`<p class="source">${k(e.note)}</p>`:""}</section>`;if(e.kind==="visuals")return`<section class="block">${e.title?`<h2>${k(e.title)}</h2>`:""}
      <div class="visuals">${e.charts.map(t=>Er(t,a())).join("")}</div>
      ${e.note?`<p class="source">${k(e.note)}</p>`:""}</section>`;if(e.kind==="table"){const t=e.columns.map((r,s)=>`<th class="${e.align?.[s]==="right"?"right":""}">${k(r)}</th>`).join(""),o=e.rows.length?e.rows.map((r,s)=>`<tr>${r.map((l,d)=>{const h=e.tone?.[s]?.[d]??"";return`<td class="${h==="up"?"up":h==="down"?"down":""}${e.align?.[d]==="right"?" right":""}">${k(l)}</td>`}).join("")}</tr>`).join(""):`<tr><td colspan="${e.columns.length}" class="empty">${k(e.empty??"No rows.")}</td></tr>`;return`<section class="block"><h2>${k(e.title)}${e.subtitle?`<em>${k(e.subtitle)}</em>`:""}</h2>
      <div class="table-wrap"><table><thead><tr>${t}</tr></thead><tbody>${o}</tbody></table></div>
      ${e.note?`<p class="source">${k(e.note)}</p>`:""}</section>`}return e.kind==="callouts"?`<section class="block"><h2>${k(e.title)}</h2>
      ${e.items.length?e.items.map($r).join(""):'<p class="empty">Nothing flagged.</p>'}
      ${e.note?`<p class="source">${k(e.note)}</p>`:""}</section>`:e.kind==="list"?`<section class="block"><h2>${k(e.title)}</h2>
      ${e.items.length?`<ul>${e.items.map(t=>`<li>${k(t)}</li>`).join("")}</ul>`:'<p class="empty">None recorded.</p>'}
      ${e.note?`<p class="source">${k(e.note)}</p>`:""}</section>`:`<section class="block"><h2>${k(e.title)}</h2>
    <div class="${e.mono?"mono-text":"review"}">${k(e.text)}</div>
    ${e.note?`<p class="source">${k(e.note)}</p>`:""}</section>`}function Cr(e){const a=e.meta.map(r=>`<div>${k(r.label)} · ${k(r.value)}</div>`).join("");let t=0;const o=()=>`c${++t}`;return`<!doctype html>
<html lang="en"><head><meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${k(e.kicker)} — ${k(e.title)}</title>
<style>
  @page { size: A4; margin: 13mm; }
  * { box-sizing: border-box; }
  body { margin:0; color:#dce8ff; font:13px/1.55 Inter, 'Segoe UI', system-ui, sans-serif;
    background:
      radial-gradient(140% 80% at 0% 0%, ${k(e.accent)}1c, transparent 62%),
      radial-gradient(120% 80% at 100% 0%, rgba(180,140,255,.10), transparent 60%),
      linear-gradient(170deg,#0e1326 0%,#070a16 70%); }
  .page { max-width:980px; margin:0 auto; padding:26px 30px 44px; }
  header { display:flex; align-items:flex-end; justify-content:space-between; gap:18px;
    padding-bottom:16px; border-bottom:1px solid ${k(e.accent)}44; }
  .brand { font:800 11px/1.2 Inter, sans-serif; letter-spacing:.26em; color:${k(e.accent)}; text-transform:uppercase; }
  h1 { margin:7px 0 3px; font:800 28px/1.12 Inter, sans-serif; letter-spacing:.01em; color:#f2f7ff; }
  .sub { color:rgba(200,224,255,.62); font:500 11px/1.5 ui-monospace, monospace; max-width:560px; }
  .stamp { text-align:right; color:rgba(200,224,255,.5); font:500 10px/1.5 ui-monospace, monospace; white-space:nowrap; }
  .stamp b { display:block; color:${k(e.accent)}; font-size:13px; }
  .stamp div { margin-top:2px; }
  h2 { display:flex; align-items:baseline; gap:10px; margin:0 0 10px;
    font:700 11px/1.2 ui-monospace, monospace; letter-spacing:.18em; text-transform:uppercase; color:${k(e.accent)}; }
  h2 em { font:500 9px/1.2 ui-monospace, monospace; letter-spacing:.04em; text-transform:none; color:rgba(200,224,255,.42); }
  .block { margin-top:24px; break-inside:auto; }
  .metric, .visual { break-inside:avoid; }
  .block > h2::after { content:''; }
  .metrics { display:grid; grid-template-columns:repeat(3,1fr); gap:8px; }
  .metric { padding:11px 12px; border:1px solid rgba(124,232,255,.15); border-radius:9px;
    background:linear-gradient(160deg, rgba(20,28,52,.72), rgba(8,10,22,.66)); }
  .metric .label { font:700 9px/1.2 ui-monospace, monospace; letter-spacing:.12em; text-transform:uppercase;
    color:rgba(200,224,255,.55); }
  .metric .value { margin-top:5px; font:700 20px/1.2 ui-monospace, monospace; text-shadow:0 0 18px currentColor; }
  .metric .detail { margin-top:3px; color:rgba(200,224,255,.45); font-size:10px; }
  .gauge { height:3px; margin-top:7px; border-radius:2px; background:rgba(124,232,255,.1); overflow:hidden; }
  .gauge i { display:block; height:100%; border-radius:2px; box-shadow:0 0 8px currentColor; }
  .gaugelabel { margin-top:3px; font:500 8px/1.3 ui-monospace, monospace; color:rgba(200,224,255,.35); letter-spacing:.05em; }
  .visuals { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
  .visual { margin:0; padding:11px 12px 8px; border:1px solid rgba(124,232,255,.14); border-radius:10px;
    background:linear-gradient(180deg, rgba(12,17,36,.66), rgba(7,9,20,.6)); break-inside:avoid; }
  .visual.wide { grid-column:1 / -1; }
  .visual figcaption { font:700 10px/1.3 ui-monospace, monospace; letter-spacing:.12em; text-transform:uppercase;
    color:#c8b6ff; margin-bottom:7px; }
  .visual figcaption span { color:rgba(200,224,255,.42); font-weight:500; letter-spacing:.03em; text-transform:none; margin-left:7px; }
  .legend { display:flex; flex-wrap:wrap; gap:12px; margin:0 0 4px; font:500 9px/1.3 ui-monospace, monospace; color:rgba(220,235,255,.7); }
  .legend span { display:inline-flex; align-items:center; gap:5px; }
  .legend i { width:14px; height:2px; border-radius:1px; }
  svg.chart { display:block; width:100%; height:auto; }
  .grid { stroke:rgba(124,232,255,.075); stroke-width:1; }
  .zero { stroke:rgba(255,255,255,.34); stroke-width:1; stroke-dasharray:3 3; }
  .axis { fill:rgba(180,212,255,.45); font:500 9px ui-monospace, monospace; }
  .rowlabel { fill:rgba(220,235,255,.78); font:600 9.5px ui-monospace, monospace; }
  .value { fill:#eaf2ff; font:700 9.5px ui-monospace, monospace; }
  .endlabel { font:700 9px ui-monospace, monospace; }
  .vnote { margin:5px 0 0; font:500 9px/1.5 ui-monospace, monospace; color:rgba(200,224,255,.42); }
  /* Wide report tables (the synthetic bar log is 12 columns) scroll inside
     their own frame on a phone instead of forcing the whole document sideways. */
  .table-wrap { width:100%; max-width:100%; overflow-x:auto; -webkit-overflow-scrolling:touch; }
  table { width:100%; border-collapse:collapse; font:500 10.5px/1.45 ui-monospace, monospace; }
  th { text-align:left; color:rgba(200,224,255,.6); font-size:9px; letter-spacing:.1em; text-transform:uppercase;
    padding:6px; border-bottom:1px solid rgba(124,232,255,.25); }
  td { padding:5px 6px; border-bottom:1px solid rgba(124,232,255,.07); overflow-wrap:anywhere; }
  /* Right-aligned report columns are numeric scores/returns. Wrapping
     +160.00% into two lines makes the value look like a different number. */
  .right { text-align:right; white-space:nowrap; }
  .up { color:#2dffb3; } .down { color:#ff6b8b; } .empty { color:rgba(200,224,255,.4); text-align:center; padding:14px; }
  .review { padding:12px 14px; border-left:2px solid ${k(e.accent)}; border-radius:0 9px 9px 0;
    background:${k(e.accent)}0d; white-space:pre-wrap; color:rgba(232,244,255,.86); }
  .mono-text { padding:10px 12px; border:1px solid rgba(124,232,255,.12); border-radius:8px;
    background:rgba(6,8,18,.55); white-space:pre-wrap; word-break:break-word;
    font:500 10px/1.55 ui-monospace, monospace; color:rgba(220,235,255,.8); }
  .review-line { padding:5px 9px; margin:4px 0; border-left:2px solid #7ce8ff; background:rgba(124,232,255,.05); border-radius:0 6px 6px 0; }
  .review-line.warn { border-left-color:#ffd43b; background:rgba(255,212,59,.06); }
  .review-line.danger { border-left-color:#ff6b8b; background:rgba(255,107,139,.06); }
  .review-line.good { border-left-color:#2dffb3; background:rgba(45,255,179,.05); }
  .review-line b { color:#7ce8ff; margin-right:7px; font-size:9px; letter-spacing:.08em; }
  .review-line.warn b { color:#ffd43b; } .review-line.danger b { color:#ff6b8b; } .review-line.good b { color:#2dffb3; }
  .source { color:rgba(200,224,255,.5); font:500 9.5px/1.5 ui-monospace, monospace; margin:7px 0 0; }
  ul { padding-left:20px; margin:4px 0; } li { margin:4px 0; color:rgba(232,244,255,.8); }
  footer { margin-top:32px; padding-top:12px; border-top:1px solid rgba(124,232,255,.16);
    color:rgba(200,224,255,.35); font:500 9px/1.5 ui-monospace, monospace; }
  @media (max-width:720px) { .metrics { grid-template-columns:repeat(2,1fr); } .visuals { grid-template-columns:1fr; } }
  @media print { body { background:#fff !important; color:#101a2e !important; }
    .table-wrap { overflow:visible !important; }
    .page { max-width:none; padding:0; }
    h1, .brand { color:#101a2e !important; }
    .metric { background:#f5f8ff !important; border-color:#c9d9ee !important; }
    .metric .value { color:#0b6fa8 !important; text-shadow:none !important; }
    .metric .label, .metric .detail, .sub, .stamp, th, .source, footer, .gaugelabel { color:#475a76 !important; }
    .visual { background:#fff !important; border-color:#c9d9ee !important; break-inside:avoid; }
    .visual figcaption, h2 { color:#0b6fa8 !important; }
    .axis, .rowlabel { fill:#475a76 !important; } .value { fill:#16243c !important; }
    .grid { stroke:#d8e3f0 !important; } .zero { stroke:#8fa8c4 !important; }
    td, .review, li, .mono-text { color:#16243c !important; }
    .mono-text { background:#f7f9fd !important; }
    .up { color:#087a4f !important; } .down { color:#a3123a !important; }
    .review-line { border-left-color:#0b6fa8 !important; background:#f4f8fd !important; }
    .review-line.warn { border-left-color:#9a6b00 !important; } .review-line.danger { border-left-color:#a3123a !important; }
    .review-line b { color:#0b6fa8 !important; }
    .legend { color:#475a76 !important; }
  }
</style></head>
<body><div class="page">
  <header>
    <div>
      <div class="brand">${k(e.kicker)}</div>
      <h1>${k(e.title)}</h1>
      <div class="sub">${k(e.subtitle)}</div>
    </div>
    <div class="stamp"><div>GENERATED</div><b>${k(e.generatedAt)}</b>${a}</div>
  </header>
  ${e.sections.map(r=>Rr(r,o)).join("")}
  <footer>${k(e.footer??"DAFE Charts · offline-first trading terminal · this report is informational, not financial advice. Past performance does not predict future results.")}</footer>
</div></body></html>`}function Ir(e){return`${`${e.kicker} ${e.title}`.replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,70)}-${new Date().toISOString().slice(0,10)}`}function qe(e,a,t){const o=new Blob([a],{type:t}),r=URL.createObjectURL(o),s=document.createElement("a");s.href=r,s.download=e,document.body.appendChild(s),s.click(),s.remove(),window.setTimeout(()=>URL.revokeObjectURL(r),1e3)}function Lr(e){return JSON.stringify({kicker:e.kicker,title:e.title,subtitle:e.subtitle,generatedAt:e.generatedAt,meta:e.meta,data:e.data??null,sections:e.sections},null,2)}function je(e,a){const t=Ir(e);if(a==="json"){qe(`${t}.json`,Lr(e),"application/json");return}const o=Cr(e);if(a==="html"){qe(`${t}.html`,o,"text/html");return}const r=window.open("","_blank");if(!r){qe(`${t}.html`,o,"text/html");return}r.document.open(),r.document.write(o),r.document.close(),r.focus(),window.setTimeout(()=>{try{r.print()}catch{}},350)}function Dr(e){const a=[`${e.kicker} — ${e.title}`,e.subtitle,`Generated ${e.generatedAt}`,""];for(const t of e.meta)a.push(`${t.label}: ${t.value}`);for(const t of e.sections)a.push("",(t.title??"VISUALS").toUpperCase()),t.kind==="metrics"?t.metrics.forEach(o=>a.push(`• ${o.label}: ${o.value}${o.detail?` (${o.detail})`:""}`)):t.kind==="visuals"?t.charts.forEach(o=>{a.push(`• ${o.title}${o.subtitle?` — ${o.subtitle}`:""}`),o.kind==="line"?o.series.forEach(r=>a.push(`  ${r.name}: ${r.values.filter(s=>s!==null&&Number.isFinite(s)).slice(-1)[0]??"—"}`)):o.kind==="bars"?o.bars.forEach(r=>a.push(`  ${r.label}: ${Pe(r.value,o.format)}`)):o.kind==="histogram"?o.bins.forEach(r=>a.push(`  ${r.label}: ${r.count}`)):o.kind==="composition"?o.parts.forEach(r=>a.push(`  ${r.label}: ${r.value}`)):o.kind==="prism"&&o.bars.forEach(r=>a.push(`  ${r.label}: ${r.value}`))}):t.kind==="table"?t.rows.length?(a.push(t.columns.join(" · ")),t.rows.slice(0,20).forEach(o=>a.push(o.join(" · "))),t.rows.length>20&&a.push(`… ${t.rows.length-20} more rows in the downloaded report.`)):a.push(t.empty??"No rows."):t.kind==="callouts"?t.items.forEach(o=>a.push(`[${(o.label??o.severity).toUpperCase()}] ${o.text}`)):t.kind==="list"?t.items.forEach(o=>a.push(`• ${o}`)):a.push(t.text),t.note&&a.push(t.note);return a.push("",e.footer??"This report is informational, not financial advice."),a.join(`
`)}function Mr(e,a=""){const t=`${e.kicker.replace(/\s+/g," ")} — ${e.title} — ${e.generatedAt}`,o=String(a||"").replace(/[\s<>]/g,""),r=6e3,s=Dr(e),l=s.length>r?`${s.slice(0,r)}

[Email body truncated at ${r.toLocaleString()} characters. Download the HTML/PDF or attach the support bundle for the complete report.]`:s,d=`mailto:${o}?subject=${encodeURIComponent(t)}&body=${encodeURIComponent(l)}`;window.location.href=d}function to(e,a){const t=document.createElement("div");t.className="ana-toolbar";const o=(m,f,y)=>{const x=document.createElement("button");return x.type="button",x.className=`ana-btn${y?" primary":""}`,x.textContent=m,x.title=f,t.appendChild(x),x},r=o("⬇ Download PDF","Opens the print dialog — choose “Save as PDF”",!0),s=o("⬇ HTML","Download a self-contained HTML report with vector charts and every table",!1),l=o("⬇ JSON","Download the same snapshot as structured data",!1),d=o("✉ Email report","Open your mail client with the full text report prefilled",!1);e.appendChild(t);const h=document.createElement("div");h.className="ana-note",h.textContent=a.note??"PDF, HTML, JSON and email all render the same report model from the current session: every metric, the vector visuals, the findings and the detail table — never a screenshot.",e.appendChild(h);let c=0;const u=()=>a.disabled?.()?(h.textContent="Run the panel first — a report is only generated from real results.",h.style.color="#ffb864",null):(h.style.color="",a.build()),b=(m,f)=>{const y=m.textContent??"";m.textContent=f,window.clearTimeout(c),c=window.setTimeout(()=>{m.textContent=y},1600)};r.onclick=()=>{const m=u();m&&je(m,"pdf")},s.onclick=()=>{const m=u();m&&(je(m,"html"),b(s,"✓ HTML"))},l.onclick=()=>{const m=u();m&&(je(m,"json"),b(l,"✓ JSON"))},d.onclick=()=>{const m=u();m&&Mr(m,a.emailTo??"")}}const Or=["1s","5s","10s","30s","1m","5m","15m","30m","1h","2h","4h","1d","1w"],Ae=["uptrend","downtrend","range","shock"],_={seed:20261202,symbol:"NQ",timeframe:"5m",bars:360,startPrice:19500,driftBps:.4,volatilityPct:.55,meanReversion:.015,regimePersistence:.965,jumpProbabilityPct:1.2,jumpScalePct:.9,adaptation:.12,volumeBase:1800,wick:.7},F={seed:{min:1,max:2147483647},bars:{min:80,max:5e3},startPrice:{min:1,max:1e6},driftBps:{min:-20,max:20},volatilityPct:{min:.05,max:5},meanReversion:{min:0,max:.2},regimePersistence:{min:.8,max:.995},jumpProbabilityPct:{min:0,max:10},jumpScalePct:{min:0,max:10},adaptation:{min:0,max:.5},volumeBase:{min:100,max:5e4},wick:{min:0,max:2}},Pr={"1s":1e3,"5s":5e3,"10s":1e4,"30s":3e4,"1m":6e4,"5m":3e5,"15m":9e5,"30m":18e5,"1h":36e5,"2h":72e5,"4h":144e5,"1d":864e5,"1w":6048e5},Nr={"1s":1/60,"5s":5/60,"10s":10/60,"30s":.5,"1m":1,"5m":5,"15m":15,"30m":30,"1h":60,"2h":120,"4h":240,"1d":390,"1w":390},zr={SPY:550,QQQ:470,IWM:215,DIA:400,AAPL:230,MSFT:420,NVDA:125,TSLA:250,META:510,GOOGL:175,AMZN:185,ES:5500,NQ:19500,YM:4e4,RTY:2100,CL:72,GC:2350,SI:29,NG:2.8,ZB:115,ZN:108,EURUSD:1.08,GBPUSD:1.27,USDJPY:157,BTCUSD:67e3,ETHUSD:3500,XLF:42,XLE:88};function ao(e){return zr[String(e||"").toUpperCase()]??500}function ro(e,a,t){let o=2166136261;for(const r of`${e.toUpperCase()}|${a}`)o=Math.imul(o^r.charCodeAt(0),16777619)>>>0;return o%2147483646+1}const G=(e,a,t)=>Math.min(t,Math.max(a,e)),ee=(e,a)=>{const t=typeof e=="number"?e:Number(e);return Number.isFinite(t)?t:a},q=(e,a)=>{const t=10**a;return Math.round(e*t)/t};function Br(e){let a=e>>>0||1;return()=>{a=a+1831565813>>>0;let t=a;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Fr(e){let a=0,t=0;for(;a<=Number.EPSILON;)a=e();for(;t<=Number.EPSILON;)t=e();return Math.sqrt(-2*Math.log(a))*Math.cos(2*Math.PI*t)}function Wr(e){const a=Math.abs(e);return a>=1e3?2:a>=10?3:a>=1?4:6}function Lt(e){const a=Ae.reduce((t,o)=>t+Math.max(0,e[o]),0)||1;return Object.fromEntries(Ae.map(t=>[t,Math.max(0,e[t])/a]))}function Ke(e,a){return Lt({uptrend:.25+Math.max(0,e)*.18,downtrend:.25+Math.max(0,-e)*.18,range:.34,shock:.08+Math.min(.18,Math.max(0,a-1)*.15)})}function Dt(e,a){let t=a();for(const o of Ae)if(t-=e[o],t<=0)return o;return"range"}function Gr(e,a,t,o,r){if(r()<o)return e;const l={...Ke(a,t),[e]:0};return Dt(Lt(l),r)}function Hr(e){let a=0;for(const t of Ae){const o=e[t];o>0&&(a-=o*Math.log(o))}return G(a/Math.log(Ae.length),0,1)}function Ur(e,a){if(e.length<2)return 0;let t=0;for(const o of e)t+=(o-a)**2;return Math.sqrt(t/(e.length-1))}function Vr(e={}){const a={..._,...e},t=Math.round(G(ee(a.seed,_.seed),1,2147483647)),o=Or.includes(a.timeframe)?a.timeframe:_.timeframe;return{seed:t,symbol:String(a.symbol||_.symbol).trim().toUpperCase().slice(0,12)||_.symbol,timeframe:o,bars:Math.round(G(ee(a.bars,_.bars),F.bars.min,F.bars.max)),startPrice:q(G(ee(a.startPrice,_.startPrice),F.startPrice.min,F.startPrice.max),4),driftBps:q(G(ee(a.driftBps,_.driftBps),F.driftBps.min,F.driftBps.max),3),volatilityPct:q(G(ee(a.volatilityPct,_.volatilityPct),F.volatilityPct.min,F.volatilityPct.max),3),meanReversion:q(G(ee(a.meanReversion,_.meanReversion),F.meanReversion.min,F.meanReversion.max),4),regimePersistence:q(G(ee(a.regimePersistence,_.regimePersistence),F.regimePersistence.min,F.regimePersistence.max),4),jumpProbabilityPct:q(G(ee(a.jumpProbabilityPct,_.jumpProbabilityPct),F.jumpProbabilityPct.min,F.jumpProbabilityPct.max),3),jumpScalePct:q(G(ee(a.jumpScalePct,_.jumpScalePct),F.jumpScalePct.min,F.jumpScalePct.max),3),adaptation:q(G(ee(a.adaptation,_.adaptation),F.adaptation.min,F.adaptation.max),3),volumeBase:Math.round(G(ee(a.volumeBase,_.volumeBase),F.volumeBase.min,F.volumeBase.max)),wick:q(G(ee(a.wick,_.wick),F.wick.min,F.wick.max),3)}}function oo(e={},a={}){const t=Vr(e),o=Br(t.seed),r=Pr[t.timeframe],s=Number.isFinite(a.startTime)?a.startTime:Date.now(),l=Math.floor(s/r)*r-(t.bars-1)*r,d=t.driftBps/1e4,h=t.volatilityPct/100,c=t.jumpProbabilityPct/100,u=t.jumpScalePct/100,b=[],m=[],f=[],y={uptrend:0,downtrend:0,range:0,shock:0};let x=t.startPrice,E=t.startPrice,L=d,C=h,P=0,M="range",W=1,V=0,X=0;for(let O=0;O<t.bars;O++){const pe=f.slice(-12),Fe=pe.length?pe.reduce((Vt,qt)=>Vt+qt,0):0,$e=G(Fe/Math.max(h*Math.sqrt(Math.max(1,pe.length)),1e-12),-2,2),We=C/Math.max(h,1e-12),Ot=M;M=O===0?Dt(Ke($e,We),o):Gr(M,$e,We,t.regimePersistence,o),O>0&&M!==Ot?(V++,W=1):W++,y[M]++;const Pt=h*(M==="shock"?2.25:M==="range"?.85:1.05);C=G(C+t.adaptation*(Pt-C+.35*(Math.abs(P)-C)),h*.2,h*6);const Nt=d+(M==="uptrend"?.18:M==="downtrend"?-.18:0)*C;L=G(L+t.adaptation*(Nt-L+.08*(P-L)),-.02,.02);const zt=x>0&&E>0?Math.log(x/E):0,Bt=-t.meanReversion*zt*(M==="range"?1:.2),Ge=o()<c,Ft=Ge?(o()*2-1)*u:0;Ge&&X++;const Re=G(L+Bt+C*Fr(o)+Ft,-.35,.35),ke=x,ue=Math.max(.01,ke*Math.exp(Re)),tt=Math.max(ke,ue)*C*t.wick,Wt=Math.max(ke,ue)+tt*o(),Gt=Math.max(.01,Math.min(ke,ue)-tt*o()),Ht=Math.min(4,Math.abs(Re)/Math.max(C,1e-12)),at=Math.max(1,Math.round(t.volumeBase*(.55+o()*.9)*(1+.9*Ht)*(M==="shock"?1.8:M==="range"?.9:1.05))),Ce=Wr(ue),Ie=q(ke,Ce),Te=q(ue,Ce),rt=Math.max(Ie,Te,q(Wt,Ce)),ot=Math.max(.01,Math.min(Ie,Te,q(Gt,Ce))),it=l+O*r;b.push({timestamp:it,open:Ie,high:rt,low:ot,close:Te,volume:at});const Ut=Ke($e,We);m.push({timestamp:it,close:Te,regime:M,regimeAge:W,entropy:q(Hr(Ut),4),confidence:q(G(Math.abs($e)/2,0,1),4),orderFlow:q(G(.5+.35*G((Te-Ie)/Math.max(rt-ot,1e-9),-1,1)+.15*G(at/Math.max(1,t.volumeBase)-1,-1,1),0,1),4),driftBps:q(L*1e4,3),volatilityPct:q(C*100,4),jump:Ge}),f.push(Re),P=Re,x=ue,E+=(ue-E)*.035}const te=b.map(O=>O.close),oe=f.reduce((O,pe)=>O+pe,0)/Math.max(1,f.length),S=Ur(f,oe),N=t.timeframe==="1w"?52:t.timeframe==="1d"?252:252*Math.max(1,390/Nr[t.timeframe]),Q=S*Math.sqrt(N)*100,z=S>0?oe/S*Math.sqrt(N):0;let ie=te[0]??t.startPrice,he=0;for(const O of te)ie=Math.max(ie,O),ie>0&&(he=Math.min(he,(O-ie)/ie*100));const ce=O=>O.length?O.reduce((pe,Fe)=>pe+Fe,0)/O.length:0,xe=m.map(O=>O.driftBps),be=m.map(O=>O.volatilityPct),et=m[m.length-1],Mt={bars:b.length,firstPrice:b[0]?.open??t.startPrice,lastPrice:b[b.length-1]?.close??t.startPrice,totalReturnPct:b.length?(b[b.length-1].close/Math.max(b[0].open,1e-9)-1)*100:0,annualizedVolPct:Q,sharpe:z,maxDrawdownPct:he,regimeSwitches:V,jumpCount:X,avgEntropy:ce(m.map(O=>O.entropy)),avgConfidence:ce(m.map(O=>O.confidence)),avgOrderFlow:ce(m.map(O=>O.orderFlow)),avgVolume:ce(b.map(O=>O.volume)),driftRangeBps:xe.length?Math.max(...xe)-Math.min(...xe):0,volRangePct:be.length?Math.max(...be)-Math.min(...be):0,finalDriftBps:et?.driftBps??t.driftBps,finalVolPct:et?.volatilityPct??t.volatilityPct,barsPerYear:N,regimeCounts:y};return{version:"adaptive-synthetic-v1",params:t,bars:b,points:m,summary:Mt,startedAt:l,synthetic:!0,calibration:a.calibration??null}}export{yr as A,Jr as B,jr as C,Ae as D,_ as E,Vr as F,Na as G,jt as H,Or as I,Cr as J,_t as L,Yr as N,_r as S,yt as T,ft as W,ar as a,Kr as b,Yt as c,Le as d,sr as e,pt as f,ir as g,ct as h,Tt as i,Ka as j,oo as k,ao as l,to as m,F as n,$t as o,eo as p,Xe as q,Oe as r,ro as s,Xa as t,ye as u,we as v,_a as w,Xr as x,Qr as y,Zr as z};
