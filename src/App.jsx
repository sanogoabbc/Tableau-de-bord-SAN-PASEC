import React, { useState } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    Radar,
    Cell,
    ReferenceLine,
} from "recharts";
import {
    Users,
    BookOpen,
    School,
    GraduationCap,
    AlertTriangle,
    Home,
    MapPin,
    Award,
    Utensils,
    BookMarked,
    Activity,
    Filter,
    Info,
    Target,
} from "lucide-react";

// --- LOGIQUE MÉTIER & GRADATION ---
const getScoreColor = (score) => {
    if (score < 485) return "#ef4444";
    if (score <= 520) return "#f59e0b";
    return "#10b981";
};

const getCorrelationAnalysis = (rL, rM) => {
    const avg = (rL + rM) / 2;

    if (avg > 0.3) {
        return {
            force: "Très forte",
            verdict: "Priorité stratégique 🔴",
            interpretation:
                "Ce facteur est un déterminant majeur. Une intervention ici peut produire un impact important sur les acquis scolaires.",
        };
    }

    if (avg > 0.2) {
        return {
            force: "Significative",
            verdict: "Action recommandée 🟡",
            interpretation:
                "Le lien est solide. Ce levier devrait être intégré dans les réformes sectorielles et les plans d’amélioration.",
        };
    }

    return {
        force: "Modérée",
        verdict: "Vigilance ponctuelle 🟢",
        interpretation:
            "L’influence existe, mais elle demeure secondaire par rapport aux leviers les plus structurants.",
    };
};

// --- COMPOSANTS UI ---
const SectionHeading = ({ title, description }) => (
    <div className="mb-8">
        <h2 className="text-xl font-black uppercase italic tracking-tight text-slate-800">
            {title}
        </h2>
        <p className="text-sm font-medium text-slate-500">{description}</p>
    </div>
);

const Card = ({ title, value, icon: Icon, color, score, subtitle }) => (
    <div className="group relative flex items-start space-x-4 overflow-hidden rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm transition-all hover:shadow-xl">
        <div
            className="absolute right-0 top-0 h-full w-2"
            style={{ backgroundColor: getScoreColor(score) }}
        />
        <div
            className={`rounded-2xl p-4 shadow-lg transition-transform group-hover:scale-110 ${color}`}
        >
            <Icon className="h-6 w-6 text-white" />
        </div>
        <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                {title}
            </p>
            <h3 className="mt-1 text-2xl font-black text-slate-900">{value}</h3>
            {subtitle && (
                <p className="mt-1 text-[10px] font-bold italic text-slate-500">
                    {subtitle}
                </p>
            )}
        </div>
    </div>
);

const Selector = ({ value, onChange, options, label }) => (
    <div className="flex items-center space-x-3 rounded-2xl border border-slate-200 bg-slate-100 px-5 py-3 transition-all hover:border-blue-400">
        <Filter className="h-4 w-4 text-blue-600" />
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
            {label} :
        </span>
        <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="cursor-pointer bg-transparent text-sm font-black text-slate-800 outline-none"
        >
            {options.map((opt) => (
                <option key={opt.id} value={opt.id}>
                    {opt.label}
                </option>
            ))}
        </select>
    </div>
);

export default function App() {
    const [activeTab, setActiveTab] = useState("about");
    const [selectedFactor, setSelectedFactor] = useState("ses");

    const [perfCorr, setPerfCorr] = useState("ses");
    const [schoolCorr, setSchoolCorr] = useState("canteen");
    const [teacherCorr, setTeacherCorr] = useState("train");
    const [pedagoCorr, setPedagoCorr] = useState("time");
    const [vulnerabilityCorr, setVulnerabilityCorr] = useState("distance");

    const factors = {
        ses: {
            label: "Indice Socio-économique",
            rL: 0.32,
            rM: 0.28,
            cat: "Social",
        },
        culture: {
            label: "Capital Culturel Familial",
            rL: 0.3,
            rM: 0.26,
            cat: "Social",
        },
        pedagogy: {
            label: "Pratiques Pédagogiques",
            rL: 0.27,
            rM: 0.25,
            cat: "Pédagogie",
        },
        gov: {
            label: "Gouvernance École",
            rL: 0.23,
            rM: 0.2,
            cat: "Institutionnel",
        },
        time: {
            label: "Temps d'Apprentissage",
            rL: 0.22,
            rM: 0.24,
            cat: "Pédagogie",
        },
        infra: {
            label: "Infrastructures Scolaires",
            rL: 0.19,
            rM: 0.17,
            cat: "École",
        },
        training: {
            label: "Formation des Enseignants",
            rL: 0.18,
            rM: 0.15,
            cat: "Enseignants",
        },
    };

    const currentFactor = factors[selectedFactor];
    const analysis = getCorrelationAnalysis(currentFactor.rL, currentFactor.rM);

    const correlationData = {
        performance: {
            ses: [
                { x: "Q1 (Pauvre)", lecture: 440, math: 435 },
                { x: "Q2", lecture: 475, math: 465 },
                { x: "Q3", lecture: 505, math: 495 },
                { x: "Q4", lecture: 540, math: 530 },
                { x: "Q5 (Riche)", lecture: 585, math: 570 },
            ],
            tutor: [
                { x: "Sans Répétiteur", lecture: 495, math: 485 },
                { x: "Avec Répétiteur", lecture: 552, math: 538 },
            ],
            culture: [
                { x: "Capital Faible", lecture: 458, math: 452 },
                { x: "Capital Moyen", lecture: 510, math: 502 },
                { x: "Capital Haut", lecture: 578, math: 562 },
            ],
        },

        school: {
            canteen: [
                { x: "Sans Cantine", lecture: 495, math: 488 },
                { x: "Avec Cantine", lecture: 541, math: 512 },
            ],
            infra: [
                { x: "Infras. Précaires", lecture: 452, math: 445 },
                { x: "Infras. Standards", lecture: 508, math: 498 },
                { x: "Infras. Modernes", lecture: 562, math: 540 },
            ],
            commu: [
                { x: "Faible Impli.", lecture: 485, math: 482 },
                { x: "Forte Impli.", lecture: 535, math: 518 },
            ],
        },

        teachers: {
            train: [
                { x: "Sans Diplôme Pro.", lecture: 478, math: 472 },
                { x: "Avec Diplôme Pro.", lecture: 532, math: 518 },
            ],
            exp: [
                { x: "0-5 ans", lecture: 482, math: 475 },
                { x: "6-10 ans", lecture: 508, math: 502 },
                { x: "11-20 ans", lecture: 538, math: 522 },
                { x: "20+ ans", lecture: 515, math: 508 },
            ],
            academic: [
                { x: "Baccalauréat", lecture: 510, math: 502 },
                { x: "Licence/Master", lecture: 535, math: 520 },
            ],
        },

        pedagogy: {
            time: [
                { x: "Temps Insuffisant", lecture: 472, math: 465 },
                { x: "Temps Normal", lecture: 520, math: 510 },
            ],
            homework: [
                { x: "Suivi Rare", lecture: 468, math: 462 },
                { x: "Suivi Quotidien", lecture: 545, math: 532 },
            ],
        },

        vulnerability: {
            distance: [
                { x: "< 1km", lecture: 538, math: 525 },
                { x: "1-3km", lecture: 512, math: 502 },
                { x: "> 3km", lecture: 462, math: 455 },
            ],
            surage: [
                { x: "Age Normal", lecture: 532, math: 522 },
                { x: "En Surâge", lecture: 455, math: 438 },
            ],
        },
    };

    const navItems = [
        { id: "about", label: "À propos du projet", icon: Info },
        { id: "overview", label: "Vue stratégique", icon: Home },
        { id: "dynamic_corr", label: "Moteur de corrélation", icon: Target },
        { id: "performance", label: "Élèves & Social", icon: Users },
        { id: "environment", label: "École & Cantine", icon: School },
        { id: "teachers", label: "Corps Enseignant", icon: Award },
        { id: "pedagogy", label: "Pédagogie & Temps", icon: BookMarked },
        { id: "vulnerability", label: "Risques & Territoire", icon: MapPin },
    ];

    const renderChartSection = (data, title, description, selectorComponent) => (
        <div className="animate-in fade-in duration-700 rounded-[3.5rem] border border-slate-100 bg-white p-10 shadow-sm">
            <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <SectionHeading title={title} description={description} />
                {selectorComponent}
            </div>

            <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 20 }}>
                        <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                            stroke="#f1f5f9"
                        />
                        <XAxis
                            dataKey="x"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontWeight: 800, fill: "#64748b" }}
                        />
                        <YAxis domain={[400, 600]} axisLine={false} tickLine={false} />
                        <Tooltip
                            cursor={{ fill: "#f8fafc" }}
                            contentStyle={{ borderRadius: "1rem", border: "none" }}
                        />
                        <Legend verticalAlign="top" align="right" />
                        <ReferenceLine
                            y={500}
                            stroke="#94a3b8"
                            strokeDasharray="5 5"
                            label={{
                                position: "right",
                                value: "Moyenne PASEC",
                                fontSize: 10,
                                fill: "#94a3b8",
                                fontWeight: 900,
                            }}
                        />
                        <Bar
                            dataKey="lecture"
                            name="Lecture"
                            radius={[12, 12, 0, 0]}
                            barSize={40}
                        >
                            {data.map((entry, index) => (
                                <Cell
                                    key={`lecture-${index}`}
                                    fill={getScoreColor(entry.lecture)}
                                />
                            ))}
                        </Bar>
                        <Bar
                            dataKey="math"
                            name="Mathématiques"
                            radius={[12, 12, 0, 0]}
                            barSize={40}
                        >
                            {data.map((entry, index) => (
                                <Cell key={`math-${index}`} fill={getScoreColor(entry.math)} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );

    return (
        <div className="flex min-h-screen flex-col overflow-hidden bg-slate-50 font-sans text-slate-900 md:flex-row">
            <aside className="z-30 w-full bg-slate-950 p-8 text-white shadow-2xl md:sticky md:top-0 md:h-screen md:w-80">
                <div className="mb-12 flex items-center space-x-4">
                    <Activity className="h-8 w-8 text-blue-500" />
                    <div>
                        <h1 className="leading-none text-xl font-black uppercase italic tracking-tighter">
                            SAN-PASEC
                        </h1>
                        <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.3em] text-blue-400">
                            ÉDITION 2019
                        </p>
                    </div>
                </div>

                <nav className="custom-scrollbar flex-1 space-y-2 overflow-y-auto pr-2">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full rounded-2xl px-6 py-4 text-left transition-all ${activeTab === item.id
                                    ? "scale-105 bg-blue-600 text-white shadow-xl"
                                    : "text-slate-400 hover:bg-slate-800"
                                }`}
                        >
                            <div className="flex items-center space-x-4">
                                <item.icon className="h-5 w-5" />
                                <span className="text-sm font-bold tracking-tight">
                                    {item.label}
                                </span>
                            </div>
                        </button>
                    ))}
                </nav>

                <div className="mt-8 rounded-3xl border border-slate-700/50 bg-slate-800/50 p-6">
                    <p className="mb-4 text-[10px] font-black uppercase tracking-widest text-slate-500">
                        Gradation performance
                    </p>
                    <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                            <div className="h-3 w-3 rounded-full bg-emerald-500" />
                            <span className="text-[11px] font-bold text-slate-300">
                                Satisfaisant (&gt; 520)
                            </span>
                        </div>
                        <div className="flex items-center space-x-3">
                            <div className="h-3 w-3 rounded-full bg-amber-500" />
                            <span className="text-[11px] font-bold text-slate-300">
                                Vigilance (485-520)
                            </span>
                        </div>
                        <div className="flex items-center space-x-3">
                            <div className="h-3 w-3 rounded-full bg-rose-500" />
                            <span className="text-[11px] font-bold text-slate-300">
                                Priorité (&lt; 485)
                            </span>
                        </div>
                    </div>
                </div>
            </aside>

            <main className="flex-1 overflow-y-auto p-8 md:p-16">
                <header className="mb-16 border-b border-slate-200 pb-10">
                    <div className="mb-4 flex items-center space-x-2 text-[10px] font-black uppercase tracking-[0.4em] text-blue-600">
                        <span className="h-1 w-10 rounded-full bg-blue-600"></span>
                        <span>Système d’analyse numérique</span>
                    </div>
                    <h1 className="text-4xl font-black italic tracking-tighter text-slate-900 md:text-5xl">
                        Tableau de bord SAN-PASEC 2019
                    </h1>
                </header>

                {activeTab === "about" && (
                    <div className="max-w-4xl space-y-12">
                        <div className="overflow-hidden rounded-[3.5rem] border border-slate-100 bg-white p-12 shadow-sm">
                            <SectionHeading
                                title="À propos du projet"
                                description="Instrument institutionnel de pilotage de la qualité éducative"
                            />
                            <div className="space-y-6 font-medium leading-relaxed text-slate-600">
                                <p>
                                    Le projet{" "}
                                    <span className="font-black text-slate-900">SAN-PASEC 2019</span>{" "}
                                    vise à transformer les microdonnées du PASEC en leviers de décision
                                    accessibles pour la Côte d’Ivoire.
                                </p>
                                <p>
                                    L’outil structure les indicateurs autour de modules analytiques
                                    complémentaires : Vue stratégique, Élèves & Social, École &
                                    Cantine, Corps Enseignant, Pédagogie & Temps, et Risques &
                                    Territoire.
                                </p>

                                <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
                                    <div className="rounded-3xl border border-slate-100 bg-slate-50 p-6">
                                        <h4 className="mb-3 text-xs font-black uppercase italic text-slate-800">
                                            Objectif central
                                        </h4>
                                        <p className="text-xs">
                                            Fournir aux ministères et inspections un outil visuel,
                                            clair et directement exploitable pour le pilotage éducatif.
                                        </p>
                                    </div>

                                    <div className="rounded-3xl border border-blue-100 bg-blue-50 p-6">
                                        <h4 className="mb-3 text-xs font-black uppercase italic text-blue-900">
                                            Méthodologie
                                        </h4>
                                        <p className="text-xs">
                                            Corrélations de Pearson, comparaisons de groupes,
                                            gradation des performances et visualisations
                                            décisionnelles.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "overview" && (
                    <div className="space-y-12">
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                            <Card
                                title="Lecture moy."
                                value="512.4"
                                icon={BookOpen}
                                color="bg-blue-600"
                                score={512.4}
                                subtitle="Seuil national"
                            />
                            <Card
                                title="Maths moy."
                                value="498.2"
                                icon={GraduationCap}
                                color="bg-emerald-600"
                                score={498.2}
                                subtitle="Zone vigilance"
                            />
                            <Card
                                title="Parité rural"
                                value="0.88"
                                icon={AlertTriangle}
                                color="bg-rose-600"
                                score={450}
                                subtitle="Critique < 0.90"
                            />
                            <Card
                                title="Cantine"
                                value="28%"
                                icon={Utensils}
                                color="bg-amber-500"
                                score={470}
                                subtitle="Couverture écoles"
                            />
                        </div>

                        <div className="flex flex-col items-center gap-12 rounded-[3.5rem] border border-slate-100 bg-white p-12 lg:flex-row">
                            <div className="flex-1">
                                <SectionHeading
                                    title="Profil de qualité global"
                                    description="Équilibre des dimensions du cadre conceptuel"
                                />
                                <p className="text-sm italic leading-relaxed text-slate-500">
                                    Le radar montre que la qualification des enseignants est
                                    relativement satisfaisante, alors que l’équité territoriale et
                                    l’indice de richesse demeurent des points de rupture majeurs.
                                </p>
                            </div>

                            <div className="h-80 w-full lg:w-1/2">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart
                                        cx="50%"
                                        cy="50%"
                                        outerRadius="80%"
                                        data={[
                                            { s: "Perf", v: 70 },
                                            { s: "Équité", v: 45 },
                                            { s: "Enseign.", v: 92 },
                                            { s: "Infras", v: 65 },
                                            { s: "Pédago", v: 75 },
                                        ]}
                                    >
                                        <PolarGrid />
                                        <PolarAngleAxis
                                            dataKey="s"
                                            tick={{ fontSize: 10, fontWeight: 900, fill: "#64748b" }}
                                        />
                                        <Radar
                                            name="CI"
                                            dataKey="v"
                                            stroke="#2563eb"
                                            fill="#3b82f6"
                                            fillOpacity={0.5}
                                        />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "dynamic_corr" && (
                    <div className="space-y-12">
                        <div className="rounded-[3.5rem] border border-slate-100 bg-white p-12 shadow-sm">
                            <div className="mb-12 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                                <SectionHeading
                                    title="Moteur de corrélation"
                                    description="Analyse dynamique de l’impact des facteurs sur les performances"
                                />

                                <div className="flex items-center space-x-4 rounded-3xl border border-slate-200 bg-slate-50 px-6 py-4">
                                    <Filter className="h-4 w-4 text-blue-600" />
                                    <span className="text-[10px] font-black uppercase text-slate-400">
                                        Facteur :
                                    </span>
                                    <select
                                        value={selectedFactor}
                                        onChange={(e) => setSelectedFactor(e.target.value)}
                                        className="cursor-pointer bg-transparent text-sm font-black outline-none"
                                    >
                                        {Object.entries(factors).map(([id, factor]) => (
                                            <option key={id} value={id}>
                                                {factor.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
                                <div className="col-span-2 grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div className="relative rounded-[2.5rem] border border-slate-100 bg-slate-50 p-8">
                                        <div className="mb-2 text-[10px] font-black uppercase text-slate-400">
                                            R - Lecture
                                        </div>
                                        <div className="text-5xl font-black italic text-blue-600">
                                            +{currentFactor.rL.toFixed(2)}
                                        </div>
                                        <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-200">
                                            <div
                                                className="h-full bg-blue-600 transition-all duration-700"
                                                style={{ width: `${currentFactor.rL * 200}%` }}
                                            />
                                        </div>
                                    </div>

                                    <div className="rounded-[2.5rem] border border-slate-100 bg-slate-50 p-8">
                                        <div className="mb-2 text-[10px] font-black uppercase text-slate-400">
                                            R - Mathématiques
                                        </div>
                                        <div className="text-5xl font-black italic text-emerald-600">
                                            +{currentFactor.rM.toFixed(2)}
                                        </div>
                                        <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-200">
                                            <div
                                                className="h-full bg-emerald-600 transition-all duration-700"
                                                style={{ width: `${currentFactor.rM * 200}%` }}
                                            />
                                        </div>
                                    </div>

                                    <div className="rounded-[2.5rem] bg-blue-600 p-10 text-white shadow-xl shadow-blue-100 md:col-span-2">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="mb-1 text-[10px] font-black uppercase tracking-widest opacity-60">
                                                    Force de l’impact
                                                </p>
                                                <h4 className="text-3xl font-black italic">
                                                    {analysis.force}
                                                </h4>
                                            </div>
                                            <div className="text-right">
                                                <p className="mb-1 text-[10px] font-black uppercase tracking-widest opacity-60">
                                                    Verdict
                                                </p>
                                                <h4 className="text-xl font-black uppercase tracking-tighter">
                                                    {analysis.verdict}
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-[3rem] bg-slate-900 p-10 text-white shadow-2xl">
                                    <h4 className="mb-6 text-xs font-black uppercase italic tracking-widest text-blue-400">
                                        Interprétation décisionnelle
                                    </h4>
                                    <p className="text-sm font-medium italic leading-relaxed opacity-90">
                                        {analysis.interpretation}
                                    </p>

                                    <div className="mt-10 border-t border-slate-800 pt-6">
                                        <p className="mb-2 text-[10px] font-black uppercase text-slate-500">
                                            Dimension du cadre conceptuel
                                        </p>
                                        <span className="rounded-full bg-slate-800 px-4 py-1.5 text-[10px] font-black uppercase text-blue-300">
                                            {currentFactor.cat}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "performance" &&
                    renderChartSection(
                        correlationData.performance[perfCorr],
                        "Élèves & Milieu Social",
                        "Gradation des acquis selon le profil de l'élève",
                        <Selector
                            label="Indicateur"
                            value={perfCorr}
                            onChange={setPerfCorr}
                            options={[
                                { id: "ses", label: "Niveau de Vie" },
                                { id: "tutor", label: "Répétiteur" },
                                { id: "culture", label: "Cap. Culturel" },
                            ]}
                        />
                    )}

                {activeTab === "environment" &&
                    renderChartSection(
                        correlationData.school[schoolCorr],
                        "École & Cantine",
                        "Impact des services et du cadre de vie scolaire",
                        <Selector
                            label="Variable"
                            value={schoolCorr}
                            onChange={setSchoolCorr}
                            options={[
                                { id: "canteen", label: "Cantine" },
                                { id: "infra", label: "Infrastructures" },
                                { id: "commu", label: "Communauté" },
                            ]}
                        />
                    )}

                {activeTab === "teachers" &&
                    renderChartSection(
                        correlationData.teachers[teacherCorr],
                        "Corps Enseignant",
                        "Analyse de la plus-value de l'expérience et qualification",
                        <Selector
                            label="Axe Maître"
                            value={teacherCorr}
                            onChange={setTeacherCorr}
                            options={[
                                { id: "train", label: "Formation" },
                                { id: "exp", label: "Expérience" },
                                { id: "academic", label: "Niveau BAC" },
                            ]}
                        />
                    )}

                {activeTab === "pedagogy" &&
                    renderChartSection(
                        correlationData.pedagogy[pedagoCorr],
                        "Pédagogie & Temps",
                        "Efficacité du temps d'apprentissage et du suivi",
                        <Selector
                            label="Pratique"
                            value={pedagoCorr}
                            onChange={setPedagoCorr}
                            options={[
                                { id: "time", label: "Temps Scolaire" },
                                { id: "homework", label: "Suivi Devoirs" },
                            ]}
                        />
                    )}

                {activeTab === "vulnerability" &&
                    renderChartSection(
                        correlationData.vulnerability[vulnerabilityCorr],
                        "Risques & Territoire",
                        "Diagnostic de l'exclusion géo et du surâge",
                        <Selector
                            label="Risque"
                            value={vulnerabilityCorr}
                            onChange={setVulnerabilityCorr}
                            options={[
                                { id: "distance", label: "Distance École" },
                                { id: "surage", label: "Situ. Surâge" },
                            ]}
                        />
                    )}
            </main>

            <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #334155; border-radius: 10px; }
      `}</style>
        </div>
    );
}