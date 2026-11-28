// ===================================================
// 🌐 GLOBAL CREW RANK SELECTION LOOKUP MATRIX MAP
// ===================================================
const rankMatrixMapping = {
    "master": [
        "0.A.01.13", "0.A.01.15", "0.A.02.03", "0.A.02.11", "0.A.02.12", "0.A.02.13", "0.A.03.09", "0.A.03.10", "0.A.04.01", "0.A.04.02", "0.A.05.08", "0.A.05.12", "0.A.06.01", "0.A.06.03", "0.A.06.04", "0.A.06.05", "0.A.06.06", "0.A.07.04", "0.A.07.06", "0.A.08.01", "0.A.08.02", "0.A.08.03",
        "0.A.01.04.P.3O", "0.A.02.12.P.3O", "0.A.02.13.P.3O", "0.A.03.01.P.3O", "0.A.01.16", "0.A.02.07", "0.A.03.01", "0.A.03.02", "0.A.03.04", "0.A.03.05", "0.A.03.20", "0.A.05.01", "0.A.05.05", "0.A.05.06", "0.A.05.07", "0.A.05.09", "0.A.07.03",
        "0.B.01.02", "0.B.01.08", "0.B.01.05", "0.B.01.09", "0.B.01.11", "0.B.02.02"
    ], // <-- ✅ This bracket was missing!

    "coff": [
        // E-Learning Matrix Keys
        "0.A.01.16", "0.A.02.01", "0.A.02.02", "0.A.02.04", "0.A.02.05", "0.A.02.06", "0.A.02.10", "0.A.02.11", "0.A.02.11.P.CO", "0.A.02.12", "0.A.02.12.P.CO", "0.A.02.13", "0.A.02.13.P.CO", "0.A.03.09", "0.A.03.10", "0.A.03.14", "0.A.03.15", "0.A.03.16", "0.A.03.17", "0.A.03.18", "0.A.03.19", "0.A.04.01", "0.A.04.02", "0.A.05.08", "0.A.05.12", "0.A.06.01", "0.A.06.03", "0.A.06.04", "0.A.06.05", "0.A.06.06", "0.A.07.06", "0.A.07.06.P.CO", "0.A.08.01", "0.A.08.02", "0.A.08.03", "0.B.01.02", "0.B.01.08", "0.C.06.01.03", "0.C.06.01.04", "0.C.06.01.10", "0.C.06.02.02", "0.C.06.02.05", "0.C.06.02.06", "0.C.06.02.07", "0.C.06.02.08", "0.C.06.02.09", "0.C.06.02.10", "0.C.06.02.11", "0.C.06.02.12", "0.C.06.02.13", "0.C.07.01.04", "0.C.07.02.01", "0.C.07.02.05", "0.C.07.02.11", "0.D.01.13", "0.D.01.14", "0.D.01.15", "0.D.01.16", "0.D.01.17", "0.D.02.16", "0.D.02.17", "0.D.02.18", "0.D.03.03", "0.D.03.04", "0.D.03.05", "0.D.03.07", "0.D.03.08", "0.D.03.09", "0.D.04.02", "0.D.04.03", "0.D.04.08", "0.D.04.09", "0.D.04.13", "0.D.04.14", "0.D.04.15", "0.D.04.17", "0.D.04.19", "0.D.04.20", "0.D.04.22", "0.D.04.23", "0.D.04.25", "0.D.04.26", "0.D.04.27", "0.D.04.28", "0.D.04.29", "0.E.01.47", "0.E.02.04", "0.E.02.06", "0.E.02.07", "0.E.02.09", "0.E.02.10", "0.E.02.11", "0.E.02.12", "0.E.02.13", "0.E.02.14", "0.E.02.15", "0.F.01.02", "0.F.01.06", "0.F.02.01", "0.F.02.02", "0.F.02.03", "0.F.02.04", "0.F.02.05", "0.F.03.05", "0.F.03.06", "0.F.04.01.09", "0.F.04.01.10", "0.F.04.01.13", "0.F.04.01.15", "0.F.04.02.01", "0.F.04.02.02", "0.F.04.02.04", "0.F.04.02.06", "0.F.04.03.05", "0.F.04.03.06", "0.F.04.04.03", "0.F.04.05.01", "0.G.01.01.02", "0.G.01.01.03", "0.G.01.02.01", "0.G.01.02.02", "0.G.01.04.03", "0.G.01.04.07", "0.G.01.05.05", "0.G.01.05.06", "0.G.01.06.01", "0.G.01.06.03", "0.H.03.04", "0.H.03.05", "0.H.07.46", "0.H.11.22", "0.H.11.23", "0.I.01.02", "0.I.01.03", "0.I.01.07", "0.I.01.09", "0.I.01.11", "0.I.01.12", "0.I.01.13", "0.I.01.14", "0.I.01.15", "0.I.02.14", "0.I.02.15", "0.J.01.01", "0.J.01.02", "0.J.01.03", "0.J.01.05", "0.J.01.07", "0.J.01.08", "0.J.01.09", "0.J.01.10", "0.J.01.10.P.CO", "0.J.01.12", "0.J.01.13", "0.J.01.14", "0.J.01.22",
        // On-Board Assessment Matrix Keys
        "0.A.01.16", "0.A.02.07", "0.A.03.01", "0.A.03.02", "0.A.03.04", "0.A.03.05", "0.A.03.20", "0.A.05.01", "0.A.05.05", "0.A.05.05.P.CO", "0.A.05.06", "0.A.05.06.P.CO", "0.A.05.07", "0.A.05.07.P.CO", "0.A.05.09", "0.A.05.09.P.CO", "0.A.07.03", "0.A.07.03.P.CO", "0.B.01.05", "0.B.01.09", "0.B.01.11", "0.B.02.02", "0.C.06.01.06", "0.C.06.01.07", "0.C.06.02.01", "0.C.06.02.03", "0.C.07.01.06", "0.C.07.01.07", "0.C.07.02.01", "0.D.02.01", "0.D.02.02", "0.D.02.03", "0.D.03.01", "0.D.03.02", "0.D.04.06", "0.D.04.07", "0.E.01.05", "0.E.01.07", "0.E.01.08", "0.E.01.09", "0.E.01.11", "0.E.01.12", "0.E.01.15", "0.E.01.23", "0.E.01.24", "0.E.01.25", "0.E.01.29", "0.E.01.30", "0.E.01.31", "0.E.02.05", "0.E.02.08", "0.F.03.03", "0.F.03.04", "0.F.04.01.02", "0.F.04.01.05", "0.F.04.01.06", "0.F.04.01.08", "0.G.01.01.01", "0.G.01.02.02.01", "0.G.01.04.01", "0.G.01.04.02", "0.G.01.05.01", "0.G.01.05.02", "0.G.01.05.03", "0.G.01.05.04", "0.G.01.05.08", "0.H.03.01", "0.H.03.02", "0.H.08.09", "0.I.01.04", "0.I.02.04", "0.I.02.05", "0.J.01.04", "0.J.01.11"
    ],

    "2off": [
        // 2M E-Learning Matrix Keys
        "0.A.01.01", "0.A.01.02", "0.A.01.04", "0.A.01.05", "0.A.01.07", "0.A.01.08", "0.A.01.12", "0.A.01.13", "0.A.02.01", "0.A.02.02", "0.A.02.04", "0.A.02.05", "0.A.02.06", "0.A.02.10", "0.A.02.11", "0.A.02.11.P.2O", "0.A.02.12", "0.A.02.12.P.2O", "0.A.02.13", "0.A.02.13.P.2O", "0.A.03.09", "0.A.03.10", "0.A.03.14", "0.A.03.15", "0.A.03.16", "0.A.03.17", "0.A.03.18", "0.A.03.19", "0.A.04.01", "0.A.04.02", "0.A.05.08", "0.A.05.12", "0.A.06.01", "0.A.06.03", "0.A.06.04", "0.A.06.05", "0.A.06.06", "0.A.07.01", "0.A.07.04", "0.A.07.06", "0.A.07.06.P.2O", "0.A.08.01", "0.A.08.02", "0.A.08.03", "0.B.01.02", "0.B.01.08", "0.C.06.01.03", "0.C.06.01.04", "0.C.06.01.10", "0.C.06.02.02", "0.C.06.02.05", "0.C.06.02.06", "0.C.06.02.07", "0.C.06.02.08", "0.C.06.02.09", "0.C.06.02.10", "0.C.06.02.11", "0.C.06.02.12", "0.C.06.02.13", "0.C.07.01.04", "0.C.07.02.01", "0.C.07.02.05", "0.D.01.13", "0.D.01.14", "0.D.01.15", "0.D.01.16", "0.D.01.17", "0.D.02.16", "0.D.02.17", "0.D.02.18", "0.D.03.03", "0.D.03.04", "0.D.03.05", "0.D.03.07", "0.D.03.08", "0.D.03.09", "0.D.04.02", "0.D.04.03", "0.D.04.08", "0.D.04.09", "0.D.04.13", "0.D.04.14", "0.D.04.15", "0.D.04.17", "0.D.04.19", "0.D.04.20", "0.D.04.22", "0.D.04.23", "0.D.04.25", "0.D.04.26", "0.D.04.27", "0.D.04.28", "0.D.04.29", "0.E.01.47", "0.E.02.04", "0.E.02.06", "0.E.02.07", "0.E.02.09", "0.E.02.10", "0.E.02.11", "0.E.02.12", "0.E.02.13", "0.E.02.14", "0.E.02.15", "0.F.01.02", "0.F.01.06", "0.F.02.01", "0.F.02.02", "0.F.02.03", "0.F.02.04", "0.F.02.05", "0.F.03.05", "0.F.03.06", "0.F.04.01.09", "0.F.04.01.10", "0.F.04.01.13", "0.F.04.01.15", "0.F.04.02.01", "0.F.04.02.02", "0.F.04.02.04", "0.F.04.02.06", "0.F.04.03.05", "0.F.04.03.06", "0.F.04.04.03", "0.F.04.05.01", "0.G.01.01.02", "0.G.01.01.03", "0.G.01.02.01", "0.G.01.02.02", "0.G.01.04.03", "0.G.01.04.07", "0.G.01.05.05", "0.G.01.05.06", "0.G.01.06.01", "0.G.01.06.03", "0.H.03.04", "0.H.03.05", "0.H.07.46", "0.H.11.22", "0.H.11.23", "0.I.01.02", "0.I.01.03", "0.I.01.07", "0.I.01.09", "0.I.01.11", "0.I.01.12", "0.I.01.13", "0.I.01.14", "0.I.01.15", "0.I.02.14", "0.I.02.15", "0.J.01.01", "0.J.01.02", "0.J.01.03", "0.J.01.05", "0.J.01.07", "0.J.01.08", "0.J.01.09", "0.J.01.10", "0.J.01.10.P.2O", "0.J.01.12", "0.J.01.13", "0.J.01.14", "0.J.01.22",
        // 2M On-Board Assessment Matrix Keys
        "0.A.03.01", "0.A.03.02", "0.A.03.04", "0.A.03.05", "0.A.03.20", "0.A.05.01", "0.A.05.04", "0.B.01.05", "0.B.01.11", "0.B.01.13", "0.B.01.14", "0.B.01.15", "0.C.06.01.07", "0.C.07.01.07", "0.D.04.06", "0.D.04.07", "0.E.01.01", "0.E.01.02", "0.E.01.03", "0.E.01.04", "0.E.01.05", "0.E.01.06", "0.E.01.11", "0.E.01.13", "0.E.01.15", "0.E.01.16", "0.E.01.21", "0.E.01.22", "0.E.01.25", "0.E.01.26", "0.E.01.27", "0.E.01.32", "0.E.01.33", "0.G.01.02.02.01", "0.H.03.02", "0.I.01.04", "0.I.02.05", "0.J.01.04", "0.J.01.11"
    ],
 
   "3off": [
        // 3M E-Learning Matrix Keys
        "0.A.01.01", "0.A.01.02", "0.A.02.01", "0.A.02.02", "0.A.02.04", "0.A.02.05", "0.A.02.06", "0.A.02.10", "0.A.02.11", "0.A.02.11.P.3O", "0.A.02.12", "0.A.02.12.P.3O", "0.A.02.13", "0.A.02.13.P.3O", "0.A.03.09", "0.A.03.10", "0.A.03.14", "0.A.03.15", "0.A.03.16", "0.A.03.17", "0.A.03.18", "0.A.03.19", "0.A.04.01", "0.A.04.02", "0.A.05.08", "0.A.05.12", "0.A.06.01", "0.A.06.03", "0.A.06.04", "0.A.06.05", "0.A.06.06", "0.A.07.01", "0.A.07.04", "0.A.07.06", "0.A.07.06.P.3O", "0.A.08.01", "0.A.08.02", "0.A.08.03", "0.B.01.02", "0.B.01.08", "0.C.06.01.03", "0.C.06.01.04", "0.C.06.01.10", "0.C.06.02.02", "0.C.06.02.05", "0.C.06.02.06", "0.C.06.02.07", "0.C.06.02.08", "0.C.06.02.09", "0.C.06.02.10", "0.C.06.02.11", "0.C.06.02.12", "0.C.06.02.13", "0.C.07.01.04", "0.C.07.02.01", "0.C.07.02.05", "0.D.01.02", "0.D.01.13", "0.D.01.14", "0.D.01.15", "0.D.01.16", "0.D.01.17", "0.D.02.16", "0.D.02.17", "0.D.02.18", "0.D.03.03", "0.D.03.04", "0.D.03.05", "0.D.03.07", "0.D.03.08", "0.D.03.09", "0.D.04.02", "0.D.04.03", "0.D.04.08", "0.D.04.09", "0.D.04.13", "0.D.04.14", "0.D.04.15", "0.D.04.17", "0.D.04.19", "0.D.04.20", "0.D.04.22", "0.D.04.23", "0.D.04.25", "0.D.04.26", "0.D.04.27", "0.D.04.28", "0.D.04.29", "0.E.01.10", "0.E.01.47", "0.E.02.02", "0.E.02.04", "0.E.02.06", "0.E.02.07", "0.E.02.09", "0.E.02.10", "0.E.02.11", "0.E.02.12", "0.E.02.13", "0.E.02.14", "0.E.02.15", "0.F.01.02", "0.F.01.06", "0.F.02.01", "0.F.02.02", "0.F.02.03", "0.F.02.04", "0.F.02.05", "0.F.03.05", "0.F.03.06", "0.F.04.01.09", "0.F.04.01.10", "0.F.04.01.13", "0.F.04.01.15", "0.F.04.02.01", "0.F.04.02.02", "0.F.04.02.04", "0.F.04.02.06", "0.F.04.03.05", "0.F.04.03.06", "0.F.04.04.03", "0.F.04.05.01", "0.G.01.01.02", "0.G.01.01.03", "0.G.01.02.01", "0.G.01.02.02", "0.G.01.04.03", "0.G.01.04.07", "0.G.01.05.05", "0.G.01.05.06", "0.G.01.06.01", "0.G.01.06.03", "0.H.03.04", "0.H.03.05", "0.H.07.46", "0.H.08.02", "0.H.08.14", "0.H.08.21", "0.H.08.26", "0.H.08.28", "0.H.08.30", "0.I.01.00", "0.I.01.01", "0.I.01.02", "0.I.01.03", "0.I.01.07", "0.I.01.09", "0.I.01.11", "0.I.01.12", "0.I.01.13", "0.I.01.14", "0.I.01.15", "0.I.02.14", "0.I.02.15", "0.I.03.01", "0.I.03.02", "0.I.03.03", "0.I.03.05", "0.J.01.01", "0.J.01.02", "0.J.01.03", "0.J.01.05", "0.J.01.06", "0.J.01.07", "0.J.01.08", "0.J.01.09", "0.J.01.10", "0.J.01.10.P.3O", "0.J.01.12", "0.J.01.13", "0.J.01.14", "0.J.01.22",
        // 3M On-Board Assessment Matrix Keys
        "0.A.03.01", "0.A.03.02", "0.A.03.04", "0.A.03.05", "0.A.03.20", "0.A.05.01", "0.A.05.04", "0.B.01.05", "0.B.01.11", "0.B.01.13", "0.B.01.14", "0.B.01.15", "0.C.06.01.07", "0.C.07.01.07", "0.D.04.06", "0.D.04.07", "0.E.01.01", "0.E.01.02", "0.E.01.03", "0.E.01.04", "0.E.01.05", "0.E.01.06", "0.E.01.11", "0.E.01.13", "0.E.01.15", "0.E.01.16", "0.E.01.21", "0.E.01.22", "0.E.01.25", "0.E.01.26", "0.E.01.27", "0.E.01.32", "0.E.01.33", "0.G.01.02.02.01", "0.H.03.02", "0.I.01.04", "0.I.02.05", "0.J.01.04", "0.J.01.11"
    ],


 "bosun": [
        // BSN E-Learning Matrix Keys
        "0.A.05.08", "0.A.05.12", "0.D.01.15", "0.D.01.16", "0.D.01.17", "0.D.02.16", "0.D.02.18", "0.D.03.05", "0.D.04.13", "0.D.04.15", "0.D.04.17", "0.D.04.19", "0.D.04.25", "0.D.04.26", "0.D.04.29", "0.E.02.14", "0.F.04.02.01", "0.G.01.04.03", "0.G.01.04.07", "0.G.01.05.05", "0.G.01.05.06", "0.G.01.06.01", "0.G.01.06.03", "0.I.01.09", "0.J.01.22",
        // BSN On-Board Assessment Matrix Keys
        "0.A.05.01", "0.A.05.04", "0.D.02.01", "0.E.01.05", "0.E.01.06", "0.E.01.11", "0.E.01.13", "0.E.01.15", "0.G.01.04.01", "0.G.01.04.02", "0.H.08.09", "0.J.01.11"
    ],

 "ab": [
        // AB E-Learning Matrix Sleutels
        "0.A.05.08", "0.D.01.15", "0.D.01.16", "0.D.01.17", "0.D.02.16", "0.D.02.18", "0.D.03.05", "0.D.04.13", "0.D.04.15", "0.D.04.17", "0.D.04.19", "0.D.04.25", "0.D.04.26", "0.D.04.29", "0.E.02.14", "0.F.04.02.01", "0.G.01.04.03", "0.G.01.04.07", "0.G.01.05.05", "0.G.01.06.01", "0.G.01.06.03", "0.I.01.09", "0.J.01.22",
        // AB On-Board Assessment Matrix Sleutels
        "0.A.05.01", "0.A.05.04", "0.E.01.01", "0.E.01.02", "0.E.01.03", "0.E.01.04", "0.E.01.05", "0.E.01.06", "0.E.01.11", "0.E.01.13", "0.E.01.15", "0.J.01.11"
    ],

 "os": [
        // OS E-Learning Matrix Sleutels
        "0.D.01.15", "0.D.01.16", "0.D.01.17", "0.D.02.16", "0.D.02.18", "0.D.03.05", "0.D.04.13", "0.D.04.15", "0.D.04.17", "0.D.04.19", "0.D.04.25", "0.D.04.26", "0.D.04.29", "0.E.02.14", "0.F.04.02.01", "0.G.01.05.05", "0.I.01.09", "0.J.01.22",
        // OS On-Board Assessment Matrix Sleutels
        "0.E.01.01", "0.E.01.02", "0.E.01.03", "0.E.01.04", "0.E.01.05", "0.E.01.06", "0.E.01.11", "0.E.01.13", "0.E.01.15", "0.J.01.11"
    ],

 "dcdt": [], "cengr": [], "1aengr": [], "2aengr": [], "3aengr": [], "no1oiler": [], "oiler": [], "wiper": [], "ecdt": [], "cck": [], "2ck": [], "msm": [], "to": []
};


// ===================================================================
// 🌐 GLOBAL MASTER RANK UNIFIED TWIN-COLUMN INTERACTIVE MATRIX DASHBOARD
// ===================================================================
var globalUnifiedDashboardHTML = `
    <div style="display: flex; gap: 30px; margin-top: 12px; padding: 20px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; width: 100%;">
        
        <!-- =================================================== -->
        <!-- COLUMN 1: E-LEARNING COMPREHENSIVE PANEL            -->
        <!-- =================================================== -->
        <div style="flex: 1; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-weight: bold; font-size: 0.75rem; color: var(--primary); text-transform: uppercase; border-bottom: 2px solid #edf2f7; padding-bottom: 6px; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
                <span>💻</span> E-Learning
            </div>
            
            <!-- TOPIC A -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-a-grid')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">A - NAVIGATION</button>
                <div id="elearning-a-grid" style="display: none; gap: 20px; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="flex: 1; display: flex; flex-direction: column; gap: 5px;">
                        <a href="#quiz-0A0113" class="mini-link">0.A.01.13</a><a href="#quiz-0A0115" class="mini-link">0.A.01.15</a>
                        <a href="#quiz-0A0203" class="mini-link">0.A.02.03</a><a href="#quiz-0A0211" class="mini-link">0.A.02.11</a>
                        <a href="#quiz-0A0212" class="mini-link">0.A.02.12</a><a href="#quiz-0A0213" class="mini-link">0.A.02.13</a>
                        <a href="#quiz-0A0309" class="mini-link">0.A.03.09</a><a href="#quiz-0A0310" class="mini-link">0.A.03.10</a>
                        <a href="#quiz-0A0401" class="mini-link">0.A.04.01</a><a href="#quiz-0A0402" class="mini-link">0.A.04.02</a>
                        <a href="#quiz-0A0508" class="mini-link">0.A.05.08</a>
                    </div>
                    <div style="flex: 1; display: flex; flex-direction: column; gap: 5px;">
                        <a href="#quiz-0A0512" class="mini-link">0.A.05.12</a><a href="#quiz-0A0601" class="mini-link">0.A.06.01</a>
                        <a href="#quiz-0A0603" class="mini-link">0.A.06.03</a><a href="#quiz-0A0604" class="mini-link">0.A.06.04</a>
                        <a href="#quiz-0A0605" class="mini-link">0.A.06.05</a><a href="#quiz-0A0606" class="mini-link">0.A.06.06</a>
                        <a href="#quiz-0A0704" class="mini-link">0.A.07.04</a><a href="#quiz-0A0706" class="mini-link">0.A.07.06</a>
                        <a href="#quiz-0A0801" class="mini-link">0.A.08.01</a><a href="#quiz-0A0802" class="mini-link">0.A.08.02</a>
                        <a href="#quiz-0A0803" class="mini-link">0.A.08.03</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC B -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-b-grid')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">B - GMDSS</button>
                <div id="elearning-b-grid" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0B0102" class="mini-link">0.B.01.02</a>
                        <a href="#quiz-0B0108" class="mini-link">0.B.01.08</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC C -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-c-grid')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">C - CARGO OPERATIONS</button>
                <div id="elearning-c-grid" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0C060202" class="mini-link">0.C.06.02.02</a>
                        <a href="#quiz-0C060205" class="mini-link">0.C.06.02.05</a>
                        <a href="#quiz-0C060206" class="mini-link">0.C.06.02.06</a>
                        <a href="#quiz-0C060213" class="mini-link">0.C.06.02.13</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC D -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-d-grid')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">D - CREWING & MGMT</button>
                <div id="elearning-d-grid" style="display: none; gap: 20px; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="flex: 1; display: flex; flex-direction: column; gap: 5px;">
                        <a href="#quiz-0D0113" class="mini-link">0.D.01.13</a><a href="#quiz-0D0114" class="mini-link">0.D.01.14</a>
                        <a href="#quiz-0D0115" class="mini-link">0.D.01.15</a><a href="#quiz-0D0116" class="mini-link">0.D.01.16</a>
                        <a href="#quiz-0D0117" class="mini-link">0.D.01.17</a><a href="#quiz-0D0216" class="mini-link">0.D.02.16</a>
                        <a href="#quiz-0D0217" class="mini-link">0.D.02.17</a><a href="#quiz-0D0218" class="mini-link">0.D.02.18</a>
                        <a href="#quiz-0D0303" class="mini-link">0.D.03.03</a><a href="#quiz-0D0304" class="mini-link">0.D.03.04</a>
                        <a href="#quiz-0D0305" class="mini-link">0.D.03.05</a><a href="#quiz-0D0306" class="mini-link">0.D.03.06</a>
                        <a href="#quiz-0D0307" class="mini-link">0.D.03.07</a><a href="#quiz-0D0308" class="mini-link">0.D.03.08</a>
                        <a href="#quiz-0D0309" class="mini-link">0.D.03.09</a>
                    </div>
                    <div style="flex: 1; display: flex; flex-direction: column; gap: 5px;">
                        <a href="#quiz-0D0402" class="mini-link">0.D.04.02</a><a href="#quiz-0D0403" class="mini-link">0.D.04.03</a>
                        <a href="#quiz-0D0408" class="mini-link">0.D.04.08</a><a href="#quiz-0D0409" class="mini-link">0.D.04.09</a>
                        <a href="#quiz-0D0413" class="mini-link">0.D.04.13</a><a href="#quiz-0D0414" class="mini-link">0.D.04.14</a>
                        <a href="#quiz-0D0415" class="mini-link">0.D.04.15</a><a href="#quiz-0D0417" class="mini-link">0.D.04.17</a>
                        <a href="#quiz-0D0419" class="mini-link">0.D.04.19</a><a href="#quiz-0D0420" class="mini-link">0.D.04.20</a>
                        <a href="#quiz-0D0422" class="mini-link">0.D.04.22</a><a href="#quiz-0D0423" class="mini-link">0.D.04.23</a>
                        <a href="#quiz-0D0424" class="mini-link">0.D.04.24</a><a href="#quiz-0D0425" class="mini-link">0.D.04.25</a>
                        <a href="#quiz-0D0426" class="mini-link">0.D.04.26</a><a href="#quiz-0D0427" class="mini-link">0.D.04.27</a>
                        <a href="#quiz-0D0428" class="mini-link">0.D.04.28</a><a href="#quiz-0D0429" class="mini-link">0.D.04.29</a>
                    </div>
                </div>
            </div>

	   <!-- TOPIC E -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-e-grid')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">E - SAFETY & SECURITY</button>
                <div id="elearning-e-grid" style="display: none; gap: 20px; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="flex: 1; display: flex; flex-direction: column; gap: 5px;">
                        <a href="#quiz-0E0147" class="mini-link">0.E.01.47</a>
                        <a href="#quiz-0E0202" class="mini-link">0.E.02.02</a>
                        <a href="#quiz-0E0204" class="mini-link">0.E.02.04</a>
                        <a href="#quiz-0E0206" class="mini-link">0.E.02.06</a>
                        <a href="#quiz-0E0207" class="mini-link">0.E.02.07</a>
                    </div>
                    <div style="flex: 1; display: flex; flex-direction: column; gap: 5px;">
			<a href="#quiz-0E0209" class="mini-link">0.E.02.09</a>
                        <a href="#quiz-0E0210" class="mini-link">0.E.02.10</a>
                        <a href="#quiz-0E0212" class="mini-link">0.E.02.12</a>
                        <a href="#quiz-0E0213" class="mini-link">0.E.02.13</a>
                        <a href="#quiz-0E0214" class="mini-link">0.E.02.14</a>
                        <a href="#quiz-0E0215" class="mini-link">0.E.02.15</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC F -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-f-grid')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">F - REGULATORY COMPLIANCE</button>
                <div id="elearning-f-grid" style="display: none; gap: 20px; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="flex: 1; display: flex; flex-direction: column; gap: 5px;">
                        <a href="#quiz-0F0102" class="mini-link">0.F.01.02</a>
                        <a href="#quiz-0F0106" class="mini-link">0.F.01.06</a>
                        <a href="#quiz-0F0201" class="mini-link">0.F.02.01</a>
                        <a href="#quiz-0F0202" class="mini-link">0.F.02.02</a>
                        <a href="#quiz-0F0203" class="mini-link">0.F.02.03</a>
                        <a href="#quiz-0F0204" class="mini-link">0.F.02.04</a>
                        <a href="#quiz-0F0205" class="mini-link">0.F.02.05</a>
                        <a href="#quiz-0F0305" class="mini-link">0.F.03.05</a>
                        <a href="#quiz-0F0306" class="mini-link">0.F.03.06</a>
                    </div>
                    <div style="flex: 1; display: flex; flex-direction: column; gap: 5px;">
                        <a href="#quiz-0F040109" class="mini-link">0.F.04.01.09</a>
                        <a href="#quiz-0F040110" class="mini-link">0.F.04.01.10</a>
                        <a href="#quiz-0F040113" class="mini-link">0.F.04.01.13</a>
                        <a href="#quiz-0F040114" class="mini-link">0.F.04.01.14</a>
                        <a href="#quiz-0F040115" class="mini-link">0.F.04.01.15</a>
                        <a href="#quiz-0F040201" class="mini-link">0.F.04.02.01</a>
                        <a href="#quiz-0F040206" class="mini-link">0.F.04.02.06</a>
                        <a href="#quiz-0F040305" class="mini-link">0.F.04.03.05</a>
                        <a href="#quiz-0F040306" class="mini-link">0.F.04.03.06</a>
                        <a href="#quiz-0F040403" class="mini-link">0.F.04.04.03</a>
                        <a href="#quiz-0F040501" class="mini-link">0.F.04.05.01</a>
                        <a href="#quiz-0F0501" class="mini-link">0.F.05.01</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC G -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-g-grid')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">G - MAINTENANCE & REPAIR</button>
                <div id="elearning-g-grid" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 5px; width: 100%;">
                        <a href="#quiz-0G010103" class="mini-link">0.G.01.01.03</a>
                        <a href="#quiz-0G010201" class="mini-link">0.G.01.02.01</a>
                        <a href="#quiz-0G010202" class="mini-link">0.G.01.02.02</a>
                        <a href="#quiz-0G010505" class="mini-link">0.G.01.05.05</a>
                        <a href="#quiz-0G010601" class="mini-link">0.G.01.06.01</a>
                        <a href="#quiz-0G010603" class="mini-link">0.G.01.06.03</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC H -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-h-grid')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">H - MACHINERY & ELECTRICAL</button>
                <div id="elearning-h-grid" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 5px; width: 100%;">
                        <a href="#quiz-0H0305" class="mini-link">0.H.03.05</a>
                        <a href="#quiz-0H0505" class="mini-link">0.H.05.05</a>
                        <a href="#quiz-0H0746" class="mini-link">0.H.07.46</a>
                        <a href="#quiz-0H0802" class="mini-link">0.H.08.02</a>
                        <a href="#quiz-0H0814" class="mini-link">0.H.08.14</a>
                        <a href="#quiz-0H0821" class="mini-link">0.H.08.21</a>
                        <a href="#quiz-0H0826" class="mini-link">0.H.08.26</a>
                        <a href="#quiz-0H0828" class="mini-link">0.H.08.28</a>
                        <a href="#quiz-0H0830" class="mini-link">0.H.08.30</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC I -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-i-grid')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">I - KLQSMS TRAINING</button>
                <div id="elearning-i-grid" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 5px; width: 100%;">
                        <a href="#quiz-0I0102" class="mini-link">0.I.01.02</a>
                        <a href="#quiz-0I0107" class="mini-link">0.I.01.07</a>
                        <a href="#quiz-0I0108" class="mini-link">0.I.01.08</a>
                        <a href="#quiz-0I0109" class="mini-link">0.I.01.09</a>
                        <a href="#quiz-0I0110" class="mini-link">0.I.01.10</a>
                        <a href="#quiz-0I0111" class="mini-link">0.I.01.11</a>
                        <a href="#quiz-0I0112" class="mini-link">0.I.01.12</a>
                        <a href="#quiz-0I0113" class="mini-link">0.I.01.13</a>
                        <a href="#quiz-0I0114" class="mini-link">0.I.01.14</a>
                        <a href="#quiz-0I0115" class="mini-link">0.I.01.15</a>
                        <a href="#quiz-0I0214" class="mini-link">0.I.02.14</a>
                        <a href="#quiz-0I0215" class="mini-link">0.I.02.15</a>
                        <a href="#quiz-0I0301" class="mini-link">0.I.03.01</a>
                        <a href="#quiz-0I0302" class="mini-link">0.I.03.02</a>
                        <a href="#quiz-0I0303" class="mini-link">0.I.03.03</a>
                        <a href="#quiz-0I0305" class="mini-link">0.I.03.05</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC J -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-j-grid')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">J - EMERGENCY RESPONSE</button>
                <div id="elearning-j-grid" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 5px; width: 100%;">
                        <a href="#quiz-0J0101" class="mini-link">0.J.01.01</a>
                        <a href="#quiz-0J0102" class="mini-link">0.J.01.02</a>
                        <a href="#quiz-0J0103" class="mini-link">0.J.01.03</a>
                        <a href="#quiz-0J0105" class="mini-link">0.J.01.05</a>
                        <a href="#quiz-0J0106" class="mini-link">0.J.01.06</a>
                        <a href="#quiz-0J0109" class="mini-link">0.J.01.09</a>
                        <a href="#quiz-0J0110" class="mini-link">0.J.01.10</a>
                        <a href="#quiz-0J0112" class="mini-link">0.J.01.12</a>
                        <a href="#quiz-0J0113" class="mini-link">0.J.01.13</a>
                        <a href="#quiz-0J0114" class="mini-link">0.J.01.14</a>
                        <a href="#quiz-0J0122" class="mini-link">0.J.01.22</a>
                    </div>
                </div>
            </div>
        </div>
	    
        
        <!-- =================================================== -->
        <!-- COLUMN 2: ON-BOARD ASSESSMENT PANEL SECTION          -->
        <!-- =================================================== -->
        <div style="flex: 1; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-weight: bold; font-size: 0.75rem; color: var(--secondary); text-transform: uppercase; border-bottom: 2px solid #edf2f7; padding-bottom: 6px; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
                <span>⚓</span> On-Board Assessment
            </div>
            
            <!-- TOPIC A -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-a-grid')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">A - NAVIGATION</button>
                <div id="onboard-a-grid" style="display: none; gap: 20px; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="flex: 1; display: flex; flex-direction: column; gap: 5px;">
                        <a href="#quiz-0A0104P3O" class="mini-link">0.A.01.04.P.3O</a>
                        <a href="#quiz-0A0212P3O" class="mini-link">0.A.02.12.P.3O</a>
                        <a href="#quiz-0A0213P3O" class="mini-link">0.A.02.13.P.3O</a>
                        <a href="#quiz-0A0301P3O" class="mini-link">0.A.03.01.P.3O</a>
                        <a href="#quiz-0A0116" class="mini-link">0.A.01.16</a>
                        <a href="#quiz-0A0207" class="mini-link">0.A.02.07</a>
                        <a href="#quiz-0A0301" class="mini-link">0.A.03.01</a>
                    </div>
                    <div style="flex: 1; display: flex; flex-direction: column; gap: 5px;">
                        <a href="#quiz-0A0302" class="mini-link">0.A.03.02</a>
                        <a href="#quiz-0A0304" class="mini-link">0.A.03.04</a>
                        <a href="#quiz-0A0305" class="mini-link">0.A.03.05</a>
                        <a href="#quiz-0A0320" class="mini-link">0.A.03.20</a>
                        <a href="#quiz-0A0501" class="mini-link">0.A.05.01</a>
                        <a href="#quiz-0A0505" class="mini-link">0.A.05.05</a>
                        <a href="#quiz-0A0506" class="mini-link">0.A.05.06</a>
                        <a href="#quiz-0A0507" class="mini-link">0.A.05.07</a>
                        <a href="#quiz-0A0509" class="mini-link">0.A.05.09</a>
                        <a href="#quiz-0A0703" class="mini-link">0.A.07.03</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC B -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-b-grid')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">B - GMDSS</button>
                <div id="onboard-b-grid" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0B0105" class="mini-link">0.B.01.05</a>
                        <a href="#quiz-0B0109" class="mini-link">0.B.01.09</a>
                        <a href="#quiz-0B0111" class="mini-link">0.B.01.11</a>
                        <a href="#quiz-0B0202" class="mini-link">0.B.02.02</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC C (Disabled because it has no codes registered in your lists) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>C - NO ASSESSMENTS</button>
            </div>

            <!-- TOPIC D -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-d-grid')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">D - Personnel Management</button>
                <div id="onboard-d-grid" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0D0201" class="mini-link">0.D.02.01</a>
                        <a href="#quiz-0D0202" class="mini-link">0.D.02.02</a>
                        <a href="#quiz-0D0203" class="mini-link">0.D.02.03</a>
                        <a href="#quiz-0D0301" class="mini-link">0.D.03.01</a>
                        <a href="#quiz-0D0302" class="mini-link">0.D.03.02</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC E -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-e-grid')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">E - SAFETY & SECURITY</button>
                <div id="onboard-e-grid" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0E0105" class="mini-link">0.E.01.05</a>
                        <a href="#quiz-0E0111" class="mini-link">0.E.01.11</a>
                        <a href="#quiz-0E0115" class="mini-link">0.E.01.15</a>
                        <a href="#quiz-0E0205" class="mini-link">0.E.02.05</a>
                        <a href="#quiz-0E0208" class="mini-link">0.E.02.08</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC F -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-f-grid')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">F - REGULATORY COMPLIANCE</button>
                <div id="onboard-f-grid" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0F0303" class="mini-link">0.F.03.03</a>
                        <a href="#quiz-0F0304" class="mini-link">0.F.03.04</a>
                        <a href="#quiz-0F040105" class="mini-link">0.F.04.01.05</a>
                        <a href="#quiz-0F040106" class="mini-link">0.F.04.01.06</a>
                        <a href="#quiz-0F040108" class="mini-link">0.F.04.01.08</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC G -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-g-grid')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">G - MAINTENANCE & REPAIR</button>
                <div id="onboard-g-grid" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0G01020201" class="mini-link">0.G.01.02.02.01</a>
                        <a href="#quiz-0G010501" class="mini-link">0.G.01.05.01</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC H -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-h-grid')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">H - MACHINERY & ELECTRICAL</button>
                <div id="onboard-h-grid" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0H0301" class="mini-link">0.H.03.01</a>
                        <a href="#quiz-0H0302" class="mini-link">0.H.03.02</a>
                        <a href="#quiz-0H0809" class="mini-link">0.H.08.09</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC I -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-i-grid')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">I - KLQSMS TRAINING</button>
                <div id="onboard-i-grid" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0I0104" class="mini-link">0.I.01.04</a>
                        <a href="#quiz-0I0202" class="mini-link">0.I.02.02</a>
                        <a href="#quiz-0I0204" class="mini-link">0.I.02.04</a>
                        <a href="#quiz-0I0205" class="mini-link">0.I.02.05</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC J -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-j-grid')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">J - EMERGENCY RESPONSE</button>
                <div id="onboard-j-grid" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0J0104" class="mini-link">0.J.01.04</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
`;

// ===================================================================
// 🌐 GLOBAL C/OFF RANK UNIFIED TWIN-COLUMN INTERACTIVE MATRIX DASHBOARD
// ===================================================================
var globalCoffMatrixHTML = `
    <div style="display: flex; gap: 30px; margin-top: 12px; padding: 20px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; width: 100%;">
        
        <!-- =================================================== -->
        <!-- COLUMN 1: E-LEARNING PANEL SECTION                   -->
        <!-- =================================================== -->
        <div style="flex: 1; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-weight: bold; font-size: 0.75rem; color: var(--primary); text-transform: uppercase; border-bottom: 2px solid #edf2f7; padding-bottom: 6px; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
                <span>💻</span> E-Learning
            </div>
            
            <!-- TOPIC A -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-a-coff')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">A - NAVIGATION</button>
                
                <!-- ✅ TWIN-COLUMN INTERACTIVE MAPPING GRID APPLIED PERMANENTLY -->
                <div id="elearning-a-coff" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0A0116" class="mini-link">0.A.01.16</a>
                        <a href="#quiz-0A0318" class="mini-link">0.A.03.18</a>
                        
                        <a href="#quiz-0A0201" class="mini-link">0.A.02.01</a>
                        <a href="#quiz-0A0319" class="mini-link">0.A.03.19</a>
                        
                        <a href="#quiz-0A0202" class="mini-link">0.A.02.02</a>
                        <a href="#quiz-0A0401" class="mini-link">0.A.04.01</a>
                        
                        <a href="#quiz-0A0204" class="mini-link">0.A.02.04</a>
                        <a href="#quiz-0A0402" class="mini-link">0.A.04.02</a>
                        
                        <a href="#quiz-0A0205" class="mini-link">0.A.02.05</a>
                        <a href="#quiz-0A0508" class="mini-link">0.A.05.08</a>
                        
                        <a href="#quiz-0A0206" class="mini-link">0.A.02.06</a>
                        <a href="#quiz-0A0512" class="mini-link">0.A.05.12</a>
                        
                        <a href="#quiz-0A0210" class="mini-link">0.A.02.10</a>
                        <a href="#quiz-0A0601" class="mini-link">0.A.06.01</a>
                        
                        <a href="#quiz-0A0211" class="mini-link">0.A.02.11</a>
                        <a href="#quiz-0A0603" class="mini-link">0.A.06.03</a>
                        
                        <a href="#quiz-0A0211PCO" class="mini-link">0.A.02.11.P.CO</a>
                        <a href="#quiz-0A0604" class="mini-link">0.A.06.04</a>
                        
                        <a href="#quiz-0A0212" class="mini-link">0.A.02.12</a>
                        <a href="#quiz-0A0605" class="mini-link">0.A.06.05</a>
                        
                        <a href="#quiz-0A0212PCO" class="mini-link">0.A.02.12.P.CO</a>
                        <a href="#quiz-0A0606" class="mini-link">0.A.06.06</a>
                        
                        <a href="#quiz-0A0213" class="mini-link">0.A.02.13</a>
                        <a href="#quiz-0A0706" class="mini-link">0.A.07.06</a>
                        
                        <a href="#quiz-0A0213PCO" class="mini-link">0.A.02.13.P.CO</a>
                        <a href="#quiz-0A0706PCO" class="mini-link">0.A.07.06.P.CO</a>
                        
                        <a href="#quiz-0A0309" class="mini-link">0.A.03.09</a>
                        <a href="#quiz-0A0801" class="mini-link">0.A.08.01</a>
                        
                        <a href="#quiz-0A0310" class="mini-link">0.A.03.10</a>
                        <a href="#quiz-0A0802" class="mini-link">0.A.08.02</a>
                        
                        <a href="#quiz-0A0314" class="mini-link">0.A.03.14</a>
                        <a href="#quiz-0A0803" class="mini-link">0.A.08.03</a>
                        
                        <a href="#quiz-0A0315" class="mini-link">0.A.03.15</a>
                        <span></span> <!-- Balance cell layout spacer wrapper alignment -->
                        
                        <a href="#quiz-0A0316" class="mini-link">0.A.03.16</a>
                        <span></span>
                        
                        <a href="#quiz-0A0317" class="mini-link">0.A.03.17</a>
                        <span></span>
                    </div>
                </div>
            </div>

            <!-- TOPIC B -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-b-coff')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">B - GMDSS</button>
                <div id="elearning-b-coff" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0B0102" class="mini-link">0.B.01.02</a>
                        <a href="#quiz-0B0108" class="mini-link">0.B.01.08</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC C -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-c-coff')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">C - CARGO OPERATIONS</button>
                <div id="elearning-c-coff" style="display: none; gap: 20px; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0C060103" class="mini-link">0.C.06.01.03</a><a href="#quiz-0C060104" class="mini-link">0.C.06.01.04</a>
                        <a href="#quiz-0C060110" class="mini-link">0.C.06.01.10</a><a href="#quiz-0C060202" class="mini-link">0.C.06.02.02</a>
                        <a href="#quiz-0C060205" class="mini-link">0.C.06.02.05</a><a href="#quiz-0C060206" class="mini-link">0.C.06.02.06</a>
                        <a href="#quiz-0C060207" class="mini-link">0.C.06.02.07</a>
                        <a href="#quiz-0C060208" class="mini-link">0.C.06.02.08</a><a href="#quiz-0C060209" class="mini-link">0.C.06.02.09</a>
                        <a href="#quiz-0C060210" class="mini-link">0.C.06.02.10</a><a href="#quiz-0C060211" class="mini-link">0.C.06.02.11</a>
                        <a href="#quiz-0C060212" class="mini-link">0.C.06.02.12</a><a href="#quiz-0C060213" class="mini-link">0.C.06.02.13</a>
                        <a href="#quiz-0C070104" class="mini-link">0.C.07.01.04</a><a href="#quiz-0C070201" class="mini-link">0.C.07.02.01</a>
                        <a href="#quiz-0C070205" class="mini-link">0.C.07.02.05</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC D -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-d-coff')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">D - CREWING & MGMT</button>
                <div id="elearning-d-coff" style="display: none; gap: 20px; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0D0113" class="mini-link">0.D.01.13</a><a href="#quiz-0D0114" class="mini-link">0.D.01.14</a>
                        <a href="#quiz-0D0115" class="mini-link">0.D.01.15</a><a href="#quiz-0D0116" class="mini-link">0.D.01.16</a>
                        <a href="#quiz-0D0117" class="mini-link">0.D.01.17</a><a href="#quiz-0D0216" class="mini-link">0.D.02.16</a>
                        <a href="#quiz-0D0217" class="mini-link">0.D.02.17</a><a href="#quiz-0D0218" class="mini-link">0.D.02.18</a>
                        <a href="#quiz-0D0303" class="mini-link">0.D.03.03</a><a href="#quiz-0D0304" class="mini-link">0.D.03.04</a>
                        <a href="#quiz-0D0305" class="mini-link">0.D.03.05</a><a href="#quiz-0D0307" class="mini-link">0.D.03.07</a>
                        <a href="#quiz-0D0308" class="mini-link">0.D.03.08</a><a href="#quiz-0D0309" class="mini-link">0.D.03.09</a>
                        <a href="#quiz-0D0402" class="mini-link">0.D.04.02</a><a href="#quiz-0D0403" class="mini-link">0.D.04.03</a>
			<a href="#quiz-0D0408" class="mini-link">0.D.04.08</a><a href="#quiz-0D0409" class="mini-link">0.D.04.09</a>
                        <a href="#quiz-0D0413" class="mini-link">0.D.04.13</a><a href="#quiz-0D0414" class="mini-link">0.D.04.14</a>
                        <a href="#quiz-0D0415" class="mini-link">0.D.04.15</a><a href="#quiz-0D0417" class="mini-link">0.D.04.17</a>
			<a href="#quiz-0D0419" class="mini-link">0.D.04.19</a><a href="#quiz-0D0420" class="mini-link">0.D.04.20</a>
                        <a href="#quiz-0D0422" class="mini-link">0.D.04.22</a><a href="#quiz-0D0423" class="mini-link">0.D.04.23</a>
                        <a href="#quiz-0D0425" class="mini-link">0.D.04.25</a><a href="#quiz-0D0426" class="mini-link">0.D.04.26</a>
			<a href="#quiz-0D0427" class="mini-link">0.D.04.27</a><a href="#quiz-0D0428" class="mini-link">0.D.04.28</a>
                        <a href="#quiz-0D0429" class="mini-link">0.D.04.29</a><span></span>
                    </div>
                </div>
            </div>


            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-e-coff')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">E - SAFETY & SECURITY</button>
                <div id="elearning-e-coff" style="display: none; gap: 20px; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0E0147" class="mini-link">0.E.01.47</a><a href="#quiz-0E0204" class="mini-link">0.E.02.04</a>
                        <a href="#quiz-0E0206" class="mini-link">0.E.02.06</a><a href="#quiz-0E0207" class="mini-link">0.E.02.07</a>
                        <a href="#quiz-0E0209" class="mini-link">0.E.02.09</a><a href="#quiz-0E0210" class="mini-link">0.E.02.10</a>
                        <a href="#quiz-0E0211" class="mini-link">0.E.02.11</a><a href="#quiz-0E0212" class="mini-link">0.E.02.12</a>
                        <a href="#quiz-0E0213" class="mini-link">0.E.02.13</a><a href="#quiz-0E0214" class="mini-link">0.E.02.14</a>
                        <a href="#quiz-0E0215" class="mini-link">0.E.02.15</a><span></span>
                    </div>
                </div>
            </div>

            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-f-coff')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">F - REGULATORY COMPLIANCE</button>
                <div id="elearning-f-coff" style="display: none; gap: 20px; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0F0102" class="mini-link">0.F.01.02</a><a href="#quiz-0F0106" class="mini-link">0.F.01.06</a>
                        <a href="#quiz-0F0201" class="mini-link">0.F.02.01</a><a href="#quiz-0F0202" class="mini-link">0.F.02.02</a>
                        <a href="#quiz-0F0203" class="mini-link">0.F.02.03</a><a href="#quiz-0F0204" class="mini-link">0.F.02.04</a>
                        <a href="#quiz-0F0205" class="mini-link">0.F.02.05</a><a href="#quiz-0F0305" class="mini-link">0.F.03.05</a>
                        <a href="#quiz-0F0306" class="mini-link">0.F.03.06</a><a href="#quiz-0F040109" class="mini-link">0.F.04.01.09</a>
                        <a href="#quiz-0F040110" class="mini-link">0.F.04.01.10</a><a href="#quiz-0F040113" class="mini-link">0.F.04.01.13</a>
                        <a href="#quiz-0F040115" class="mini-link">0.F.04.01.15</a><a href="#quiz-0F040201" class="mini-link">0.F.04.02.01</a>
                        <a href="#quiz-0F040202" class="mini-link">0.F.04.02.02</a>
                        <a href="#quiz-0F040204" class="mini-link">0.F.04.02.04</a>
                        <a href="#quiz-0F040206" class="mini-link">0.F.04.02.06</a>
                        <a href="#quiz-0F040305" class="mini-link">0.F.04.03.05</a>
                        <a href="#quiz-0F040306" class="mini-link">0.F.04.03.06</a>
                        <a href="#quiz-0F040403" class="mini-link">0.F.04.04.03</a>
                        <a href="#quiz-0F040501" class="mini-link">0.F.04.05.01</a><span></span>
                    </div>
                </div>
            </div>


            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-g-coff')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">G - MAINTENANCE & REPAIR</button>
                <div id="elearning-g-coff" style="display: none; gap: 20px; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0G010102" class="mini-link">0.G.01.01.02</a>
                        <a href="#quiz-0G010103" class="mini-link">0.G.01.01.03</a>
                        <a href="#quiz-0G010201" class="mini-link">0.G.01.02.01</a>
                        <a href="#quiz-0G010202" class="mini-link">0.G.01.02.02</a>
                        <a href="#quiz-0G010403" class="mini-link">0.G.01.04.03</a>
                        <a href="#quiz-0G010407" class="mini-link">0.G.01.04.07</a>
                        <a href="#quiz-0G010505" class="mini-link">0.G.01.05.05</a>
                        <a href="#quiz-0G010506" class="mini-link">0.G.01.05.06</a>
                        <a href="#quiz-0G010601" class="mini-link">0.G.01.06.01</a>
                        <a href="#quiz-0G010603" class="mini-link">0.G.01.06.03</a>
                    </div>
                </div>
            </div>

            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-h-coff')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">H - MACHINERY & ELECTRICAL</button>
                <div id="elearning-h-coff" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0H0304" class="mini-link">0.H.03.04</a>
                        <a href="#quiz-0H0305" class="mini-link">0.H.03.05</a>
                        <a href="#quiz-0H0746" class="mini-link">0.H.07.46</a>
                        <a href="#quiz-0H1122" class="mini-link">0.H.11.22</a>
                        <a href="#quiz-0H1123" class="mini-link">0.H.11.23</a><span></span>
                    </div>
                </div>
            </div>

            <!-- TOPIC I -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-i-coff')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">I - KLQSMS TRAINING</button>
                <div id="elearning-i-coff" style="display: none; gap: 20px; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0I0102" class="mini-link">0.I.01.02</a><a href="#quiz-0I0103" class="mini-link">0.I.01.03</a>
                        <a href="#quiz-0I0107" class="mini-link">0.I.01.07</a><a href="#quiz-0I0109" class="mini-link">0.I.01.09</a>
                        <a href="#quiz-0I0111" class="mini-link">0.I.01.11</a><a href="#quiz-0I0112" class="mini-link">0.I.01.12</a>
                        <a href="#quiz-0I0113" class="mini-link">0.I.01.13</a><a href="#quiz-0I0114" class="mini-link">0.I.01.14</a>
                        <a href="#quiz-0I0115" class="mini-link">0.I.01.15</a><a href="#quiz-0I0214" class="mini-link">0.I.02.14</a>
                        <a href="#quiz-0I0215" class="mini-link">0.I.02.15</a><span></span>
                    </div>
                </div>
            </div>

            <!-- TOPIC J -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-j-coff')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">J - EMERGENCY RESPONSE</button>
                <div id="elearning-j-coff" style="display: none; gap: 20px; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0J0101" class="mini-link">0.J.01.01</a><a href="#quiz-0J0102" class="mini-link">0.J.01.02</a>
                        <a href="#quiz-0J0103" class="mini-link">0.J.01.03</a><a href="#quiz-0J0105" class="mini-link">0.J.01.05</a>
                        <a href="#quiz-0J0107" class="mini-link">0.J.01.07</a><a href="#quiz-0J0108" class="mini-link">0.J.01.08</a>
                        <a href="#quiz-0J0109" class="mini-link">0.J.01.09</a><a href="#quiz-0J0110" class="mini-link">0.J.01.10</a>
                        <a href="#quiz-0J0110PCO" class="mini-link">0.J.01.10.P.CO</a><a href="#quiz-0J0112" class="mini-link">0.J.01.12</a>
                        <a href="#quiz-0J0113" class="mini-link">0.J.01.13</a><a href="#quiz-0J0114" class="mini-link">0.J.01.14</a>
                        <a href="#quiz-0J0122" class="mini-link">0.J.01.22</a><span></span>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- =================================================== -->
        <!-- COLUMN 2: ON-BOARD ASSESSMENT PANEL SECTION          -->
        <!-- =================================================== -->
        <div style="flex: 1; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-weight: bold; font-size: 0.75rem; color: var(--secondary); text-transform: uppercase; border-bottom: 2px solid #edf2f7; padding-bottom: 6px; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
                <span>⚓</span> On-Board Assessment
            </div>
            
            <!-- TOPIC A -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-a-coff')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">A - NAVIGATION</button>
                <div id="onboard-a-coff" style="display: none; gap: 20px; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0A0116" class="mini-link">0.A.01.16</a><a href="#quiz-0A0207" class="mini-link">0.A.02.07</a>
                        <a href="#quiz-0A0301" class="mini-link">0.A.03.01</a><a href="#quiz-0A0302" class="mini-link">0.A.03.02</a>
                        <a href="#quiz-0A0304" class="mini-link">0.A.03.04</a><a href="#quiz-0A0305" class="mini-link">0.A.03.05</a>
                        <a href="#quiz-0A0320" class="mini-link">0.A.03.20</a>
                        <a href="#quiz-0A0501" class="mini-link">0.A.05.01</a><a href="#quiz-0A0505" class="mini-link">0.A.05.05</a>
                        <a href="#quiz-0A0505PCO" class="mini-link">0.A.05.05.P.CO</a><a href="#quiz-0A0506" class="mini-link">0.A.05.06</a>
                        <a href="#quiz-0A0506PCO" class="mini-link">0.A.05.06.P.CO</a><a href="#quiz-0A0507" class="mini-link">0.A.05.07</a>
                        <a href="#quiz-0A0507PCO" class="mini-link">0.A.05.07.P.CO</a><a href="#quiz-0A0509" class="mini-link">0.A.05.09</a>
                        <a href="#quiz-0A0509PCO" class="mini-link">0.A.05.09.P.CO</a><a href="#quiz-0A0703" class="mini-link">0.A.07.03</a>
                        <a href="#quiz-0A0703PCO" class="mini-link">0.A.07.03.P.CO</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC B -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-b-coff')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">B - GMDSS</button>
                <div id="onboard-b-coff" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0B0105" class="mini-link">0.B.01.05</a>
                        <a href="#quiz-0B0109" class="mini-link">0.B.01.09</a>
                        <a href="#quiz-0B0111" class="mini-link">0.B.01.11</a>
                        <a href="#quiz-0B0202" class="mini-link">0.B.02.02</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC C -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-c-coff')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">C - CARGO OPERATIONS</button>
                <div id="onboard-c-coff" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0C060106" class="mini-link">0.C.06.01.06</a>
                        <a href="#quiz-0C060107" class="mini-link">0.C.06.01.07</a>
                        <a href="#quiz-0C060201" class="mini-link">0.C.06.02.01</a>
                        <a href="#quiz-0C060203" class="mini-link">0.C.06.02.03</a>
                        <a href="#quiz-0C070106" class="mini-link">0.C.07.01.06</a>
                        <a href="#quiz-0C070107" class="mini-link">0.C.07.01.07</a>
                        <a href="#quiz-0C070201" class="mini-link">0.C.07.02.01</a><span></span>
                    </div>
                </div>
            </div>

            <!-- TOPIC D -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-d-coff')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">D - Personnel Management</button>
                <div id="onboard-d-coff" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0D0201" class="mini-link">0.D.02.01</a>
                        <a href="#quiz-0D0202" class="mini-link">0.D.02.02</a>
                        <a href="#quiz-0D0203" class="mini-link">0.D.02.03</a>
                        <a href="#quiz-0D0301" class="mini-link">0.D.03.01</a>
                        <a href="#quiz-0D0302" class="mini-link">0.D.03.02</a>
                        <a href="#quiz-0D0406" class="mini-link">0.D.04.06</a>
			<a href="#quiz-0D0407" class="mini-link">0.D.04.07</a><span></span>
                    </div>
                </div>
            </div>

            <!-- TOPIC E -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-e-coff')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">E - SAFETY & SECURITY</button>
                <div id="onboard-e-coff" style="display: none; gap: 20px; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0E0105" class="mini-link">0.E.01.05</a>
                        <a href="#quiz-0E0107" class="mini-link">0.E.01.07</a>
                        <a href="#quiz-0E0108" class="mini-link">0.E.01.08</a>
                        <a href="#quiz-0E0109" class="mini-link">0.E.01.09</a>
                        <a href="#quiz-0E0111" class="mini-link">0.E.01.11</a>
                        <a href="#quiz-0E0112" class="mini-link">0.E.01.12</a>
                        <a href="#quiz-0E0115" class="mini-link">0.E.01.15</a>
                        <a href="#quiz-0E0123" class="mini-link">0.E.01.23</a>
                        <a href="#quiz-0E0124" class="mini-link">0.E.01.24</a>
                        <a href="#quiz-0E0125" class="mini-link">0.E.01.25</a>
                        <a href="#quiz-0E0129" class="mini-link">0.E.01.29</a>
                        <a href="#quiz-0E0130" class="mini-link">0.E.01.30</a>
			<a href="#quiz-0E0131" class="mini-link">0.E.01.31</a>
                        <a href="#quiz-0E0205" class="mini-link">0.E.02.05</a>
                        <a href="#quiz-0E0208" class="mini-link">0.E.02.08</a><span></span>
                    </div>
                </div>
            </div>


            <!-- TOPIC F -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-f-coff')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">F - REGULATORY COMPLIANCE</button>
                <div id="onboard-f-coff" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0F0303" class="mini-link">0.F.03.03</a>
                        <a href="#quiz-0F0304" class="mini-link">0.F.03.04</a>
                        <a href="#quiz-0F040102" class="mini-link">0.F.04.01.02</a>
                        <a href="#quiz-0F040105" class="mini-link">0.F.04.01.05</a>
                        <a href="#quiz-0F040106" class="mini-link">0.F.04.01.06</a>
                        <a href="#quiz-0F040108" class="mini-link">0.F.04.01.08</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC G -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-g-coff')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">G - MAINTENANCE & REPAIR</button>
                <div id="onboard-g-coff" style="display: none; gap: 20px; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0G010101" class="mini-link">0.G.01.01.01</a>
                        <a href="#quiz-0G01020201" class="mini-link">0.G.01.02.02.01</a>
                        <a href="#quiz-0G010401" class="mini-link">0.G.01.04.01</a>
                        <a href="#quiz-0G010402" class="mini-link">0.G.01.04.02</a>
                        <a href="#quiz-0G010501" class="mini-link">0.G.01.05.01</a>
                        <a href="#quiz-0G010502" class="mini-link">0.G.01.05.02</a>
                        <a href="#quiz-0G010503" class="mini-link">0.G.01.05.03</a>
                        <a href="#quiz-0G010504" class="mini-link">0.G.01.05.04</a>
                        <a href="#quiz-0G010508" class="mini-link">0.G.01.05.08</a><span></span>
                    </div>
                </div>
            </div>

            <!-- TOPIC H -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-h-coff')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">H - MACHINERY & ELECTRICAL</button>
                <div id="onboard-h-coff" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0H0301" class="mini-link">0.H.03.01</a>
                        <a href="#quiz-0H0302" class="mini-link">0.H.03.02</a>
                        <a href="#quiz-0H0809" class="mini-link">0.H.08.09</a><span></span>
                    </div>
                </div>
            </div>

            <!-- TOPIC I -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-i-coff')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">I - KLQSMS TRAINING</button>
                <div id="onboard-i-coff" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0I0104" class="mini-link">0.I.01.04</a>
                        <a href="#quiz-0I0204" class="mini-link">0.I.02.04</a>
                        <a href="#quiz-0I0205" class="mini-link">0.I.02.05</a><span></span>
                    </div>
                </div>
            </div>

            <!-- TOPIC J -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-j-coff')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">J - EMERGENCY RESPONSE</button>
                <div id="onboard-j-coff" style="display: none; padding: 10px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0J0104" class="mini-link">0.J.01.04</a>
                        <a href="#quiz-0J0111" class="mini-link">0.J.01.11</a>
                    </div>
                </div>
            </div>
        </div>

    </div>
`;

// ===================================================================
// 🌐 GLOBAL 2/OFF (2M) RANK UNIFIED TWIN-COLUMN INTERACTIVE MATRIX DASHBOARD
// ===================================================================
var global2offMatrixHTML = `
    <div style="display: flex; gap: 30px; margin-top: 12px; padding: 20px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; width: 100%;">
        
        <!-- COLUMN 1: E-LEARNING (LEFT SIDE) -->
        <div style="flex: 1; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-weight: bold; font-size: 0.75rem; color: var(--primary); text-transform: uppercase; border-bottom: 2px solid #edf2f7; padding-bottom: 6px; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
                <span>💻</span> E-Learning 
            </div>
            
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-a-2off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">A - NAVIGATION</button>
                <div id="elearning-a-2off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0A0101" class="mini-link">0.A.01.01</a><a href="#quiz-0A0314" class="mini-link">0.A.03.14</a>
                        <a href="#quiz-0A0102" class="mini-link">0.A.01.02</a><a href="#quiz-0A0315" class="mini-link">0.A.03.15</a>
                        <a href="#quiz-0A0104" class="mini-link">0.A.01.04</a><a href="#quiz-0A0316" class="mini-link">0.A.03.16</a>
                        <a href="#quiz-0A0105" class="mini-link">0.A.01.05</a><a href="#quiz-0A0317" class="mini-link">0.A.03.17</a>
                        <a href="#quiz-0A0107" class="mini-link">0.A.01.07</a><a href="#quiz-0A0318" class="mini-link">0.A.03.18</a>
                        <a href="#quiz-0A0108" class="mini-link">0.A.01.08</a><a href="#quiz-0A0319" class="mini-link">0.A.03.19</a>
                        <a href="#quiz-0A0112" class="mini-link">0.A.01.12</a><a href="#quiz-0A0401" class="mini-link">0.A.04.01</a>
                        <a href="#quiz-0A0113" class="mini-link">0.A.01.13</a><a href="#quiz-0A0402" class="mini-link">0.A.04.02</a>
                        <a href="#quiz-0A0201" class="mini-link">0.A.02.01</a><a href="#quiz-0A0508" class="mini-link">0.A.05.08</a>
                        <a href="#quiz-0A0202" class="mini-link">0.A.02.02</a><a href="#quiz-0A0512" class="mini-link">0.A.05.12</a>
                        <a href="#quiz-0A0204" class="mini-link">0.A.02.04</a><a href="#quiz-0A0601" class="mini-link">0.A.06.01</a>
                        <a href="#quiz-0A0205" class="mini-link">0.A.02.05</a><a href="#quiz-0A0603" class="mini-link">0.A.06.03</a>
                        <a href="#quiz-0A0206" class="mini-link">0.A.02.06</a><a href="#quiz-0A0604" class="mini-link">0.A.06.04</a>
                        <a href="#quiz-0A0210" class="mini-link">0.A.02.10</a><a href="#quiz-0A0605" class="mini-link">0.A.06.05</a>
                        <a href="#quiz-0A0211" class="mini-link">0.A.02.11</a><a href="#quiz-0A0606" class="mini-link">0.A.06.06</a>
                        <a href="#quiz-0A0211P2O" class="mini-link">0.A.02.11.P.2O</a><a href="#quiz-0A0701" class="mini-link">0.A.07.01</a>
                        <a href="#quiz-0A0212" class="mini-link">0.A.02.12</a><a href="#quiz-0A0704" class="mini-link">0.A.07.04</a>
                        <a href="#quiz-0A0212P2O" class="mini-link">0.A.02.12.P.2O</a><a href="#quiz-0A0706" class="mini-link">0.A.07.06</a>
                        <a href="#quiz-0A0213" class="mini-link">0.A.02.13</a><a href="#quiz-0A0706P2O" class="mini-link">0.A.07.06.P.2O</a>
                        <a href="#quiz-0A0213P2O" class="mini-link">0.A.02.13.P.2O</a><a href="#quiz-0A0801" class="mini-link">0.A.08.01</a>
                        <a href="#quiz-0A0309" class="mini-link">0.A.03.09</a><a href="#quiz-0A0802" class="mini-link">0.A.08.02</a>
                        <a href="#quiz-0A0310" class="mini-link">0.A.03.10</a><a href="#quiz-0A0803" class="mini-link">0.A.08.03</a>
                    </div>
                </div>
            </div>

            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-b-2off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">B - GMDSS</button>
                <div id="elearning-b-2off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0B0102" class="mini-link">0.B.01.02</a>
                        <a href="#quiz-0B0108" class="mini-link">0.B.01.08</a>
                    </div>
                </div>
            </div>

            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-c-2off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">C - CARGO OPERATIONS</button>
                <div id="elearning-c-2off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0C060103" class="mini-link">0.C.06.01.03</a><a href="#quiz-0C060209" class="mini-link">0.C.06.02.09</a>
                        <a href="#quiz-0C060104" class="mini-link">0.C.06.01.04</a><a href="#quiz-0C060210" class="mini-link">0.C.06.02.10</a>
                        <a href="#quiz-0C060110" class="mini-link">0.C.06.01.10</a><a href="#quiz-0C060211" class="mini-link">0.C.06.02.11</a>
                        <a href="#quiz-0C060202" class="mini-link">0.C.06.02.02</a><a href="#quiz-0C060212" class="mini-link">0.C.06.02.12</a>
                        <a href="#quiz-0C060205" class="mini-link">0.C.06.02.05</a><a href="#quiz-0C060213" class="mini-link">0.C.06.02.13</a>
                        <a href="#quiz-0C060206" class="mini-link">0.C.06.02.06</a><a href="#quiz-0C070104" class="mini-link">0.C.07.01.04</a>
                        <a href="#quiz-0C060207" class="mini-link">0.C.06.02.07</a><a href="#quiz-0C070201" class="mini-link">0.C.07.02.01</a>
                        <a href="#quiz-0C060208" class="mini-link">0.C.06.02.08</a><a href="#quiz-0C070205" class="mini-link">0.C.07.02.05</a>
                    </div>
                </div>
            </div>

            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-d-2off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">D - Personnel Management</button>
                <div id="elearning-d-2off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0D0113" class="mini-link">0.D.01.13</a><a href="#quiz-0D0402" class="mini-link">0.D.04.02</a>
                        <a href="#quiz-0D0114" class="mini-link">0.D.01.14</a><a href="#quiz-0D0403" class="mini-link">0.D.04.03</a>
                        <a href="#quiz-0D0115" class="mini-link">0.D.01.15</a><a href="#quiz-0D0408" class="mini-link">0.D.04.08</a>
                        <a href="#quiz-0D0116" class="mini-link">0.D.01.16</a><a href="#quiz-0D0409" class="mini-link">0.D.04.09</a>
                        <a href="#quiz-0D0117" class="mini-link">0.D.01.17</a><a href="#quiz-0D0413" class="mini-link">0.D.04.13</a>
                        <a href="#quiz-0D0216" class="mini-link">0.D.02 logic</a><a href="#quiz-0D0414" class="mini-link">0.D.04.14</a>
                        <a href="#quiz-0D0217" class="mini-link">0.D.02.17</a><a href="#quiz-0D0415" class="mini-link">0.D.04.15</a>
                        <a href="#quiz-0D0218" class="mini-link">0.D.02.18</a><a href="#quiz-0D0417" class="mini-link">0.D.04.17</a>
                        <a href="#quiz-0D0303" class="mini-link">0.D.03.03</a><a href="#quiz-0D0419" class="mini-link">0.D.04.19</a>
                        <a href="#quiz-0D0304" class="mini-link">0.D.03.04</a><a href="#quiz-0D0420" class="mini-link">0.D.04.20</a>
                        <a href="#quiz-0D0305" class="mini-link">0.D.03.05</a><a href="#quiz-0D0422" class="mini-link">0.D.04.22</a>
                        <a href="#quiz-0D0307" class="mini-link">0.D.03.07</a><a href="#quiz-0D0423" class="mini-link">0.D.04.23</a>
                        <a href="#quiz-0D0308" class="mini-link">0.D.03.08</a><a href="#quiz-0D0425" class="mini-link">0.D.04.25</a>
		  	<a href="#quiz-0D0309" class="mini-link">0.D.03.09</a><a href="#quiz-0D0426" class="mini-link">0.D.04.26</a>
			<a href="#quiz-0D0427" class="mini-link">0.D.04.27</a>
                        <a href="#quiz-0D0428" class="mini-link">0.D.04.28</a>
                        <a href="#quiz-0D0429" class="mini-link">0.D.04.29</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC E -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-e-2off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">E - SAFETY & SECURITY</button>
                <div id="elearning-e-2off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0E0147" class="mini-link">0.E.01.47</a><a href="#quiz-0E0211" class="mini-link">0.E.02.11</a>
                        <a href="#quiz-0E0204" class="mini-link">0.E.02.04</a><a href="#quiz-0E0212" class="mini-link">0.E.02.12</a>
                        <a href="#quiz-0E0206" class="mini-link">0.E.02.06</a><a href="#quiz-0E0213" class="mini-link">0.E.02.13</a>
                        <a href="#quiz-0E0207" class="mini-link">0.E.02.07</a><a href="#quiz-0E0214" class="mini-link">0.E.02.14</a>
                        <a href="#quiz-0E0209" class="mini-link">0.E.02.09</a><a href="#quiz-0E0215" class="mini-link">0.E.02.15</a>
                        <a href="#quiz-0E0210" class="mini-link">0.E.02.10</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC F -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-f-2off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">F - REGULATORY COMPLIANCE</button>
                <div id="elearning-f-2off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0F0102" class="mini-link">0.F.01.02</a><a href="#quiz-0F040113" class="mini-link">0.F.04.01.13</a>
                        <a href="#quiz-0F0106" class="mini-link">0.F.01.06</a><a href="#quiz-0F040115" class="mini-link">0.F.04.01.15</a>
                        <a href="#quiz-0F0201" class="mini-link">0.F.02.01</a><a href="#quiz-0F040201" class="mini-link">0.F.04.02.01</a>
                        <a href="#quiz-0F0202" class="mini-link">0.F.02.02</a><a href="#quiz-0F040202" class="mini-link">0.F.04.02.02</a>
                        <a href="#quiz-0F0203" class="mini-link">0.F.02.03</a><a href="#quiz-0F040204" class="mini-link">0.F.04.02.04</a>
                        <a href="#quiz-0F0204" class="mini-link">0.F.02.04</a><a href="#quiz-0F040206" class="mini-link">0.F.04.02.06</a>
                        <a href="#quiz-0F0205" class="mini-link">0.F.02.05</a><a href="#quiz-0F040305" class="mini-link">0.F.04.03.05</a>
                        <a href="#quiz-0F0305" class="mini-link">0.F.03.05</a><a href="#quiz-0F040306" class="mini-link">0.F.04.03.06</a>
                        <a href="#quiz-0F0306" class="mini-link">0.F.03.06</a><a href="#quiz-0F040403" class="mini-link">0.F.04.04.03</a>
                        <a href="#quiz-0F040109" class="mini-link">0.F.04.01.09</a><a href="#quiz-0F040501" class="mini-link">0.F.04.05.01</a>
                        <a href="#quiz-0F040110" class="mini-link">0.F.04.01.10</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC G -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-g-2off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">G - MAINTENANCE & REPAIR</button>
                <div id="elearning-g-2off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0G010102" class="mini-link">0.G.01.01.02</a><a href="#quiz-0G010505" class="mini-link">0.G.01.05.05</a>
                        <a href="#quiz-0G010103" class="mini-link">0.G.01.01.03</a><a href="#quiz-0G010506" class="mini-link">0.G.01.05.06</a>
                        <a href="#quiz-0G010201" class="mini-link">0.G.01.02.01</a><a href="#quiz-0G010601" class="mini-link">0.G.01.06.01</a>
                        <a href="#quiz-0G010202" class="mini-link">0.G.01.02.02</a><a href="#quiz-0G010603" class="mini-link">0.G.01.06.03</a>
                        <a href="#quiz-0G010403" class="mini-link">0.G.01.04.03</a><a href="#quiz-0G010407" class="mini-link">0.G.01.04.07</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC H -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-h-2off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">H - MACHINERY & ELECTRICAL</button>
                <div id="elearning-h-2off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0H0304" class="mini-link">0.H.03.04</a><a href="#quiz-0H1122" class="mini-link">0.H.11.22</a>
                        <a href="#quiz-0H0305" class="mini-link">0.H.03.05</a><a href="#quiz-0H1123" class="mini-link">0.H.11.23</a>
                        <a href="#quiz-0H0746" class="mini-link">0.H.07.46</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC I -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-i-2off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">I - KLQSMS TRAINING</button>
                <div id="elearning-i-2off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0I0102" class="mini-link">0.I.01.02</a><a href="#quiz-0I0113" class="mini-link">0.I.01.13</a>
                        <a href="#quiz-0I0103" class="mini-link">0.I.01.03</a><a href="#quiz-0I0114" class="mini-link">0.I.01.14</a>
                        <a href="#quiz-0I0107" class="mini-link">0.I.01.07</a><a href="#quiz-0I0115" class="mini-link">0.I.01.15</a>
                        <a href="#quiz-0I0109" class="mini-link">0.I.01.09</a><a href="#quiz-0I0214" class="mini-link">0.I.02.14</a>
                        <a href="#quiz-0I0111" class="mini-link">0.I.01.11</a><a href="#quiz-0I0215" class="mini-link">0.I.02.15</a>
                        <a href="#quiz-0I0112" class="mini-link">0.I.01.12</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC J -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-j-2off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">J - EMERGENCY RESPONSE</button>
                <div id="elearning-j-2off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0J0101" class="mini-link">0.J.01.01</a><a href="#quiz-0J0110P2O" class="mini-link">0.J.01.10.P.2O</a>
                        <a href="#quiz-0J0102" class="mini-link">0.J.01.02</a><a href="#quiz-0J0112" class="mini-link">0.J.01.12</a>
                        <a href="#quiz-0J0103" class="mini-link">0.J.01.03</a><a href="#quiz-0J0113" class="mini-link">0.J.01.13</a>
                        <a href="#quiz-0J0105" class="mini-link">0.J.01.05</a><a href="#quiz-0J0114" class="mini-link">0.J.01.14</a>
                        <a href="#quiz-0J0107" class="mini-link">0.J.01.07</a><a href="#quiz-0J0122" class="mini-link">0.J.01.22</a>
                        <a href="#quiz-0J0108" class="mini-link">0.J.01.08</a><span></span>
                        <a href="#quiz-0J0109" class="mini-link">0.J.01.09</a><span></span>
                        <a href="#quiz-0J0110" class="mini-link">0.J.01.10</a><span></span>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- COLUMN 2: ON-BOARD ASSESSMENT PANEL SECTION (RIGHT SIDE) -->
        <div style="flex: 1; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-weight: bold; font-size: 0.75rem; color: var(--secondary); text-transform: uppercase; border-bottom: 2px solid #edf2f7; padding-bottom: 6px; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
                <span>⚓</span> On-Board Assessment 
            </div>
            
            <!-- TOPIC A -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-a-2off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">A - NAVIGATION</button>
                <div id="onboard-a-2off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0A0301" class="mini-link">0.A.03.01</a><a href="#quiz-0A0320" class="mini-link">0.A.03.20</a>
                        <a href="#quiz-0A0302" class="mini-link">0.A.03.02</a><a href="#quiz-0A0501" class="mini-link">0.A.05.01</a>
                        <a href="#quiz-0A0304" class="mini-link">0.A.03.04</a><a href="#quiz-0A0504" class="mini-link">0.A.05.04</a>
                        <a href="#quiz-0A0305" class="mini-link">0.A.03.05</a><span></span>
                    </div>
                </div>
            </div>

            <!-- TOPIC B -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-b-2off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">B - GMDSS</button>
                <div id="onboard-b-2off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0B0105" class="mini-link">0.B.01.05</a><a href="#quiz-0B0114" class="mini-link">0.B.01.14</a>
                        <a href="#quiz-0B0111" class="mini-link">0.B.01.11</a><a href="#quiz-0B0115" class="mini-link">0.B.01.15</a>
                        <a href="#quiz-0B0113" class="mini-link">0.B.01.13</a><span></span>
                    </div>
                </div>
            </div>

            <!-- TOPIC C -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-c-2off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">C - CARGO OPERATIONS</button>
                <div id="onboard-c-2off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0C060107" class="mini-link">0.C.06.01.07</a>
                        <a href="#quiz-0C070107" class="mini-link">0.C.07.01.07</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC D -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-d-2off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">D - Personnel Management</button>
                <div id="onboard-d-2off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0D0406" class="mini-link">0.D.04.06</a>
                        <a href="#quiz-0D0407" class="mini-link">0.D.04.07</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC E -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-e-2off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">E - SAFETY & SECURITY</button>
                <div id="onboard-e-2off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0E0101" class="mini-link">0.E.01.01</a><a href="#quiz-0E0116" class="mini-link">0.E.01.16</a>
                        <a href="#quiz-0E0102" class="mini-link">0.E.01.02</a><a href="#quiz-0E0121" class="mini-link">0.E.01.21</a>
                        <a href="#quiz-0E0103" class="mini-link">0.E.01.03</a><a href="#quiz-0E0122" class="mini-link">0.E.01.22</a>
                        <a href="#quiz-0E0104" class="mini-link">0.E.01.04</a><a href="#quiz-0E0125" class="mini-link">0.E.01.25</a>
                        <a href="#quiz-0E0105" class="mini-link">0.E.01.05</a><a href="#quiz-0E0126" class="mini-link">0.E.01.26</a>
                        <a href="#quiz-0E0106" class="mini-link">0.E.01.06</a><a href="#quiz-0E0127" class="mini-link">0.E.01.27</a>
                        <a href="#quiz-0E0111" class="mini-link">0.E.01.11</a><a href="#quiz-0E0132" class="mini-link">0.E.01.32</a>
                        <a href="#quiz-0E0113" class="mini-link">0.E.01.13</a><a href="#quiz-0E0133" class="mini-link">0.E.01.33</a>
                        <a href="#quiz-0E0115" class="mini-link">0.E.01.15</a><span></span>
                    </div>
                </div>
            </div>

	    <!-- TOPIC F (Disabled because it has no codes registered in your lists) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>F - NO ASSESSMENTS</button>
            </div>

            <!-- TOPIC G -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-g-2off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">G - MAINTENANCE & REPAIR</button>
                <div id="onboard-g-2off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0G01020201" class="mini-link">0.G.01.02.02.01</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC H -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-h-2off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">H - MACHINERY & ELECTRICAL</button>
                <div id="onboard-h-2off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0H0302" class="mini-link">0.H.03.02</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC I -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-i-2off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">I - KLQSMS TRAINING</button>
<div id="onboard-i-2off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0I0104" class="mini-link">0.I.01.04</a>
                        <a href="#quiz-0I0205" class="mini-link">0.I.02.05</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC J -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-j-2off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">J - EMERGENCY RESPONSE</button>
                <div id="onboard-j-2off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0J0104" class="mini-link">0.J.01.04</a>
                        <a href="#quiz-0J0111" class="mini-link">0.J.01.11</a>


		   </div>
                </div>
            </div>
        </div>
    </div>
`;


// ===================================================================
// 🌐 GLOBAL 3/OFF (3M) RANK UNIFIED TWIN-COLUMN INTERACTIVE MATRIX DASHBOARD
// ===================================================================
var global3offMatrixHTML = `
    <div style="display: flex; gap: 30px; margin-top: 12px; padding: 20px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; width: 100%;">
        
        <!-- COLUMN 1: E-LEARNING PANEL SECTION (LEFT SIDE) -->
        <div style="flex: 1; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-weight: bold; font-size: 0.75rem; color: var(--primary); text-transform: uppercase; border-bottom: 2px solid #edf2f7; padding-bottom: 6px; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
                <span>💻</span> E-Learning
            </div>
            
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-a-3off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">A - NAVIGATION</button>
                <div id="elearning-a-3off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0A0101" class="mini-link">0.A.01.01</a><a href="#quiz-0A0314" class="mini-link">0.A.03.14</a>
                        <a href="#quiz-0A0102" class="mini-link">0.A.01.02</a><a href="#quiz-0A0315" class="mini-link">0.A.03.15</a>
                        <a href="#quiz-0A0201" class="mini-link">0.A.02.01</a><a href="#quiz-0A0316" class="mini-link">0.A.03.16</a>
                        <a href="#quiz-0A0202" class="mini-link">0.A.02.02</a><a href="#quiz-0A0317" class="mini-link">0.A.03.17</a>
                        <a href="#quiz-0A0204" class="mini-link">0.A.02.04</a><a href="#quiz-0A0318" class="mini-link">0.A.03.18</a>
                        <a href="#quiz-0A0205" class="mini-link">0.A.02.05</a><a href="#quiz-0A0319" class="mini-link">0.A.03.19</a>
                        <a href="#quiz-0A0206" class="mini-link">0.A.02.06</a><a href="#quiz-0A0401" class="mini-link">0.A.04.01</a>
                        <a href="#quiz-0A0210" class="mini-link">0.A.02.10</a><a href="#quiz-0A0402" class="mini-link">0.A.04.02</a>
                        <a href="#quiz-0A0211" class="mini-link">0.A.02.11</a><a href="#quiz-0A0508" class="mini-link">0.A.05.08</a>
                        <a href="#quiz-0A0211P3O" class="mini-link">0.A.02.11.P.3O</a><a href="#quiz-0A0512" class="mini-link">0.A.05.12</a>
                        <a href="#quiz-0A0212" class="mini-link">0.A.02.12</a><a href="#quiz-0A0601" class="mini-link">0.A.06.01</a>
                        <a href="#quiz-0A0212P3O" class="mini-link">0.A.02.12.P.3O</a><a href="#quiz-0A0603" class="mini-link">0.A.06.03</a>
                        <a href="#quiz-0A0213" class="mini-link">0.A.02.13</a><a href="#quiz-0A0604" class="mini-link">0.A.06.04</a>
                        <a href="#quiz-0A0213P3O" class="mini-link">0.A.02.13.P.3O</a><a href="#quiz-0A0605" class="mini-link">0.A.06.05</a>
                        <a href="#quiz-0A0309" class="mini-link">0.A.03.09</a><a href="#quiz-0A0606" class="mini-link">0.A.06.06</a>
                        <a href="#quiz-0A0310" class="mini-link">0.A.03.10</a><a href="#quiz-0A0701" class="mini-link">0.A.07.01</a>
                        <a href="#quiz-0A0704" class="mini-link">0.A.07.04</a>
                        <a href="#quiz-0A0706" class="mini-link">0.A.07.06</a>
                        <a href="#quiz-0A0706P3O" class="mini-link">0.A.07.06.P.3O</a>
                        <a href="#quiz-0A0801" class="mini-link">0.A.08.01</a>
                        <a href="#quiz-0A0802" class="mini-link">0.A.08.02</a>
                        <a href="#quiz-0A0803" class="mini-link">0.A.08.03</a>
                    </div>
                </div>
            </div>

            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-b-3off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">B - GMDSS</button>
                <div id="elearning-b-3off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0B0102" class="mini-link">0.B.01.02</a>
                        <a href="#quiz-0B0108" class="mini-link">0.B.01.08</a>
                    </div>
                </div>
            </div>

            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-c-3off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">C - CARGO OPERATIONS</button>
                <div id="elearning-c-3off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0C060103" class="mini-link">0.C.06.01.03</a><a href="#quiz-0C060209" class="mini-link">0.C.06.02.09</a>
                        <a href="#quiz-0C060104" class="mini-link">0.C.06.01.04</a><a href="#quiz-0C060210" class="mini-link">0.C.06.02.10</a>
                        <a href="#quiz-0C060110" class="mini-link">0.C.06.01.10</a><a href="#quiz-0C060211" class="mini-link">0.C.06.02.11</a>
                        <a href="#quiz-0C060202" class="mini-link">0.C.06.02.02</a><a href="#quiz-0C060212" class="mini-link">0.C.06.02.12</a>
                        <a href="#quiz-0C060205" class="mini-link">0.C.06.02.05</a><a href="#quiz-0C060213" class="mini-link">0.C.06.02.13</a>
                        <a href="#quiz-0C060206" class="mini-link">0.C.06.02.06</a><a href="#quiz-0C070104" class="mini-link">0.C.07.01.04</a>
                        <a href="#quiz-0C060207" class="mini-link">0.C.06.02.07</a><a href="#quiz-0C070201" class="mini-link">0.C.07.02.01</a>
                        <a href="#quiz-0C060208" class="mini-link">0.C.06.02.08</a><a href="#quiz-0C070205" class="mini-link">0.C.07.02.05</a>
                    </div>
                </div>
            </div>
        

            <!-- TOPIC D -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-d-3off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer; letter-spacing: 0.5px;">D - PERSONNEL MANAGEMENT</button>
                <div id="elearning-d-3off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0D0102" class="mini-link">0.D.01.02</a><a href="#quiz-0D0402" class="mini-link">0.D.04.02</a>
                        <a href="#quiz-0D0113" class="mini-link">0.D.01.13</a><a href="#quiz-0D0403" class="mini-link">0.D.04.03</a>
                        <a href="#quiz-0D0114" class="mini-link">0.D.01.14</a><a href="#quiz-0D0408" class="mini-link">0.D.04.08</a>
                        <a href="#quiz-0D0115" class="mini-link">0.D.01.15</a><a href="#quiz-0D0409" class="mini-link">0.D.04.09</a>
                        <a href="#quiz-0D0116" class="mini-link">0.D.01.16</a><a href="#quiz-0D0413" class="mini-link">0.D.04.13</a>
                        <a href="#quiz-0D0117" class="mini-link">0.D.01.17</a><a href="#quiz-0D0414" class="mini-link">0.D.04.14</a>
                        <a href="#quiz-0D0216" class="mini-link">0.D.02.16</a><a href="#quiz-0D0415" class="mini-link">0.D.04.15</a>
                        <a href="#quiz-0D0217" class="mini-link">0.D.02.17</a><a href="#quiz-0D0417" class="mini-link">0.D.04.17</a>
                        <a href="#quiz-0D0218" class="mini-link">0.D.02.18</a><a href="#quiz-0D0419" class="mini-link">0.D.04.19</a>
                        <a href="#quiz-0D0303" class="mini-link">0.D.03.03</a><a href="#quiz-0D0420" class="mini-link">0.D.04.20</a>
                        <a href="#quiz-0D0304" class="mini-link">0.D.03.04</a><a href="#quiz-0D0422" class="mini-link">0.D.04.22</a>
                        <a href="#quiz-0D0305" class="mini-link">0.D.03.05</a><a href="#quiz-0D0423" class="mini-link">0.D.04.23</a>
                        <a href="#quiz-0D0307" class="mini-link">0.D.03.07</a><a href="#quiz-0D0425" class="mini-link">0.D.04.25</a>
                        <a href="#quiz-0D0308" class="mini-link">0.D.03.08</a><a href="#quiz-0D0426" class="mini-link">0.D.04.26</a>
                        <a href="#quiz-0D0309" class="mini-link">0.D.03.09</a><a href="#quiz-0D0427" class="mini-link">0.D.04.27</a>
                        <a href="#quiz-0D0428" class="mini-link">0.D.04.28</a><a href="#quiz-0D0429" class="mini-link">0.D.04.29</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC E -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-e-3off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">E - SAFETY & SECURITY</button>
                <div id="elearning-e-3off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0E0110" class="mini-link">0.E.01.10</a><a href="#quiz-0E0209" class="mini-link">0.E.02.09</a>
                        <a href="#quiz-0E0147" class="mini-link">0.E.01.47</a><a href="#quiz-0E0210" class="mini-link">0.E.02.10</a>
                        <a href="#quiz-0E0202" class="mini-link">0.E.02.02</a><a href="#quiz-0E0211" class="mini-link">0.E.02.11</a>
                        <a href="#quiz-0E0204" class="mini-link">0.E.02.04</a><a href="#quiz-0E0212" class="mini-link">0.E.02.12</a>
                        <a href="#quiz-0E0206" class="mini-link">0.E.02.06</a><a href="#quiz-0E0213" class="mini-link">0.E.02.13</a>
                        <a href="#quiz-0E0207" class="mini-link">0.E.02.07</a><a href="#quiz-0E0214" class="mini-link">0.E.02.14</a>
                        <span></span><a href="#quiz-0E0215" class="mini-link">0.E.02.15</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC F -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-f-3off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">F - REGULATORY COMPLIANCE</button>
                <div id="elearning-f-3off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0F0102" class="mini-link">0.F.01.02</a><a href="#quiz-0F040113" class="mini-link">0.F.04.01.13</a>
                        <a href="#quiz-0F0106" class="mini-link">0.F.01.06</a><a href="#quiz-0F040115" class="mini-link">0.F.04.01.15</a>
                        <a href="#quiz-0F0201" class="mini-link">0.F.02.01</a><a href="#quiz-0F040201" class="mini-link">0.F.04.02.01</a>
                        <a href="#quiz-0F0202" class="mini-link">0.F.02.02</a><a href="#quiz-0F040202" class="mini-link">0.F.04.02.02</a>
                        <a href="#quiz-0F0203" class="mini-link">0.F.02.03</a><a href="#quiz-0F040204" class="mini-link">0.F.04.02.04</a>
                        <a href="#quiz-0F0204" class="mini-link">0.F.02.04</a><a href="#quiz-0F040206" class="mini-link">0.F.04.02.06</a>
                        <a href="#quiz-0F0205" class="mini-link">0.F.02.05</a><a href="#quiz-0F040305" class="mini-link">0.F.04.03.05</a>
                        <a href="#quiz-0F0305" class="mini-link">0.F.03.05</a><a href="#quiz-0F040306" class="mini-link">0.F.04.03.06</a>
                        <a href="#quiz-0F0306" class="mini-link">0.F.03.06</a><a href="#quiz-0F040403" class="mini-link">0.F.04.04.03</a>
                        <a href="#quiz-0F040109" class="mini-link">0.F.04.01.09</a><a href="#quiz-0F040501" class="mini-link">0.F.04.05.01</a>
                        <a href="#quiz-0F040110" class="mini-link">0.F.04.01.10</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC G -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-g-3off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">G - MAINTENANCE & REPAIR</button>
                <div id="elearning-g-3off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0G010102" class="mini-link">0.G.01.01.02</a><a href="#quiz-0G010505" class="mini-link">0.G.01.05.05</a>
                        <a href="#quiz-0G010103" class="mini-link">0.G.01.01.03</a><a href="#quiz-0G010506" class="mini-link">0.G.01.05.06</a>
                        <a href="#quiz-0G010201" class="mini-link">0.G.01.02.01</a><a href="#quiz-0G010601" class="mini-link">0.G.01.06.01</a>
                        <a href="#quiz-0G010202" class="mini-link">0.G.01.02.02</a><a href="#quiz-0G010603" class="mini-link">0.G.01.06.03</a>
                        <a href="#quiz-0G010403" class="mini-link">0.G.01.04.03</a><a href="#quiz-0G010407" class="mini-link">0.G.01.04.07</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC H -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-h-3off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">H - MACHINERY & ELECTRICAL</button>
                <div id="elearning-h-3off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
			<a href="#quiz-0H0304" class="mini-link">0.H.03.04</a><a href="#quiz-0H0821" class="mini-link">0.H.08.21</a>
                        <a href="#quiz-0H0305" class="mini-link">0.H.03.05</a><a href="#quiz-0H0826" class="mini-link">0.H.08.26</a>
                        <a href="#quiz-0H0746" class="mini-link">0.H.07.46</a><a href="#quiz-0H0828" class="mini-link">0.H.08.28</a>
                        <a href="#quiz-0H0802" class="mini-link">0.H.08.02</a><a href="#quiz-0H0830" class="mini-link">0.H.08.30</a>
                        <a href="#quiz-0H0814" class="mini-link">0.H.08.14</a><span></span>
                    </div>
                </div>
            </div>

            <!-- TOPIC I -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-i-3off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">I - KLQSMS TRAINING</button>
                <div id="elearning-i-3off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0I0100" class="mini-link">0.I.01.00</a><a href="#quiz-0I0113" class="mini-link">0.I.01.13</a>
                        <a href="#quiz-0I0101" class="mini-link">0.I.01.01</a><a href="#quiz-0I0114" class="mini-link">0.I.01.14</a>
                        <a href="#quiz-0I0102" class="mini-link">0.I.01.02</a><a href="#quiz-0I0115" class="mini-link">0.I.01.15</a>
                        <a href="#quiz-0I0103" class="mini-link">0.I.01.03</a><a href="#quiz-0I0214" class="mini-link">0.I.02.14</a>
                        <a href="#quiz-0I0107" class="mini-link">0.I.01.07</a><a href="#quiz-0I0215" class="mini-link">0.I.02.15</a>
                        <a href="#quiz-0I0109" class="mini-link">0.I.01.09</a><a href="#quiz-0I0301" class="mini-link">0.I.03.01</a>
                        <a href="#quiz-0I0111" class="mini-link">0.I.01.11</a><a href="#quiz-0I0302" class="mini-link">0.I.03.02</a>
                        <a href="#quiz-0I0112" class="mini-link">0.I.01.12</a><a href="#quiz-0I0303" class="mini-link">0.I.03.03</a>
                        <span></span><a href="#quiz-0I0305" class="mini-link">0.I.03.05</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC J -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-j-3off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">J - EMERGENCY RESPONSE</button>
                <div id="elearning-j-3off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0J0101" class="mini-link">0.J.01.01</a><a href="#quiz-0J0110P3O" class="mini-link">0.J.01.10.P.3O</a>
                        <a href="#quiz-0J0102" class="mini-link">0.J.01.02</a><a href="#quiz-0J0112" class="mini-link">0.J.01.12</a>
                        <a href="#quiz-0J0103" class="mini-link">0.J.01.03</a><a href="#quiz-0J0113" class="mini-link">0.J.01.13</a>
                        <a href="#quiz-0J0105" class="mini-link">0.J.01.05</a><a href="#quiz-0J0114" class="mini-link">0.J.01.14</a>
                        <a href="#quiz-0J0106" class="mini-link">0.J.01.06</a><a href="#quiz-0J0122" class="mini-link">0.J.01.22</a>
                        <a href="#quiz-0J0107" class="mini-link">0.J.01.07</a><span></span>
                        <a href="#quiz-0J0108" class="mini-link">0.J.01.08</a><span></span>
                        <a href="#quiz-0J0109" class="mini-link">0.J.01.09</a><span></span>
                        <a href="#quiz-0J0110" class="mini-link">0.J.01.10</a><span></span>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- COLUMN 2: ON-BOARD ASSESSMENT PANEL SECTION (RIGHT SIDE) -->
        <div style="flex: 1; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-weight: bold; font-size: 0.75rem; color: var(--secondary); text-transform: uppercase; border-bottom: 2px solid #edf2f7; padding-bottom: 6px; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
                <span>⚓</span> On-Board Assessment
            </div>
            
            <!-- TOPIC A -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-a-3off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">A - NAVIGATION</button>
                <div id="onboard-a-3off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0A0301" class="mini-link">0.A.03.01</a><a href="#quiz-0A0320" class="mini-link">0.A.03.20</a>
                        <a href="#quiz-0A0302" class="mini-link">0.A.03.02</a><a href="#quiz-0A0501" class="mini-link">0.A.05.01</a>
                        <a href="#quiz-0A0304" class="mini-link">0.A.03.04</a><a href="#quiz-0A0504" class="mini-link">0.A.05.04</a>
                        <a href="#quiz-0A0305" class="mini-link">0.A.03.05</a><span></span>
                    </div>
                </div>
            </div>

            <!-- TOPIC B -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-b-3off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">B - GMDSS</button>
                <div id="onboard-b-3off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0B0105" class="mini-link">0.B.01.05</a><a href="#quiz-0B0114" class="mini-link">0.B.01.14</a>
                        <a href="#quiz-0B0111" class="mini-link">0.B.01.11</a><a href="#quiz-0B0115" class="mini-link">0.B.01.15</a>
                        <a href="#quiz-0B0113" class="mini-link">0.B.01.13</a><span></span>
                    </div>
                </div>
            </div>

            <!-- TOPIC C -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-c-3off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">C - CARGO OPERATIONS</button>
                <div id="onboard-c-3off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0C060107" class="mini-link">0.C.06.01.07</a>
                        <a href="#quiz-0C070107" class="mini-link">0.C.07.01.07</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC D -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-d-3off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">D - Personnel Management</button>
                <div id="onboard-d-3off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0D0406" class="mini-link">0.D.04.06</a>
                        <a href="#quiz-0D0407" class="mini-link">0.D.04.07</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC E -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-e-3off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">E - SAFETY & SECURITY</button>
                <div id="onboard-e-3off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
		    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0E0101" class="mini-link">0.E.01.01</a><a href="#quiz-0E0116" class="mini-link">0.E.01.16</a>
                        <a href="#quiz-0E0102" class="mini-link">0.E.01.02</a><a href="#quiz-0E0121" class="mini-link">0.E.01.21</a>
                        <a href="#quiz-0E0103" class="mini-link">0.E.01.03</a><a href="#quiz-0E0122" class="mini-link">0.E.01.22</a>
                        <a href="#quiz-0E0104" class="mini-link">0.E.01.04</a><a href="#quiz-0E0125" class="mini-link">0.E.01.25</a>
                        <a href="#quiz-0E0105" class="mini-link">0.E.01.05</a><a href="#quiz-0E0126" class="mini-link">0.E.01.26</a>
                        <a href="#quiz-0E0106" class="mini-link">0.E.01.06</a><a href="#quiz-0E0127" class="mini-link">0.E.01.27</a>
                        <a href="#quiz-0E0111" class="mini-link">0.E.01.11</a><a href="#quiz-0E0132" class="mini-link">0.E.01.32</a>
                        <a href="#quiz-0E0113" class="mini-link">0.E.01.13</a><a href="#quiz-0E0133" class="mini-link">0.E.01.33</a>
                        <a href="#quiz-0E0115" class="mini-link">0.E.01.15</a><span></span>
                    </div>
                </div>
            </div>

	    <!-- TOPIC F (Disabled because it has no codes registered in your lists) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>F - NO ASSESSMENTS</button>
            </div>


            <!-- TOPIC G -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-g-3off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">G - MAINTENANCE & REPAIR</button>
                <div id="onboard-g-3off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0G01020201" class="mini-link">0.G.01.02.02.01</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC H -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-h-3off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">H - MACHINERY & ELECTRICAL</button>
                <div id="onboard-h-3off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0H0302" class="mini-link">0.H.03.02</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC I -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-i-3off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">I - KLQSMS TRAINING</button>
                <div id="onboard-i-3off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0I0104" class="mini-link">0.I.01.04</a>
                        <a href="#quiz-0I0205" class="mini-link">0.I.02.05</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC J -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-j-3off')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">J - EMERGENCY RESPONSE</button>
                <div id="onboard-j-3off" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0J0104" class="mini-link">0.J.01.04</a>
                        <a href="#quiz-0J0111" class="mini-link">0.J.01.11</a>

		    </div>
                </div>
            </div>
        </div>
    </div>
`;

// ===================================================================
// 🌐 GLOBAL BOSUN (BSN) RANK UNIFIED TWIN-COLUMN INTERACTIVE MATRIX DASHBOARD
// ===================================================================
var globalBosunMatrixHTML = `
    <div style="display: flex; gap: 30px; margin-top: 12px; padding: 20px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; width: 100%;">
        
        <!-- COLUMN 1: E-LEARNING PANEL SECTION (LEFT SIDE) -->
        <div style="flex: 1; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-weight: bold; font-size: 0.75rem; color: var(--primary); text-transform: uppercase; border-bottom: 2px solid #edf2f7; padding-bottom: 6px; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
                <span>💻</span> E-Learning (BOSUN)
            </div>
            
            <!-- TOPIC A -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-a-bosun')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">A - NAVIGATION</button>
                <div id="elearning-a-bosun" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0A0508" class="mini-link">0.A.05.08</a>
                        <a href="#quiz-0A0512" class="mini-link">0.A.05.12</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC B (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>B - NO E-LEARNING</button>
            </div>

            <!-- TOPIC C (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>C - NO E-LEARNING</button>
            </div>

            <!-- TOPIC D -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-d-bosun')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">D - CREWING & MGMT</button>
                <div id="elearning-d-bosun" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0D0115" class="mini-link">0.D.01.15</a><a href="#quiz-0D0413" class="mini-link">0.D.04.13</a>
                        <a href="#quiz-0D0116" class="mini-link">0.D.01.16</a><a href="#quiz-0D0415" class="mini-link">0.D.04.15</a>
                        <a href="#quiz-0D0117" class="mini-link">0.D.01.17</a><a href="#quiz-0D0417" class="mini-link">0.D.04.17</a>
                        <a href="#quiz-0D0216" class="mini-link">0.D.02.16</a><a href="#quiz-0D0419" class="mini-link">0.D.04.19</a>
                        <a href="#quiz-0D0218" class="mini-link">0.D.02.18</a><a href="#quiz-0D0425" class="mini-link">0.D.04.25</a>
                        <a href="#quiz-0D0305" class="mini-link">0.D.03.05</a><a href="#quiz-0D0426" class="mini-link">0.D.04.26</a>
                        <span></span><a href="#quiz-0D0429" class="mini-link">0.D.04.29</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC E -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-e-bosun')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">E - SAFETY & SECURITY</button>
                <div id="elearning-e-bosun" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0E0214" class="mini-link">0.E.02.14</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC F -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-f-bosun')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">F - REGULATORY COMPLIANCE</button>
                <div id="elearning-f-bosun" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0F040201" class="mini-link">0.F.04.02.01</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC G -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-g-bosun')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">G - MAINTENANCE & REPAIR</button>
                <div id="elearning-g-bosun" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0G010403" class="mini-link">0.G.01.04.03</a><a href="#quiz-0G010506" class="mini-link">0.G.01.05.06</a>
                        <a href="#quiz-0G010407" class="mini-link">0.G.01.04.07</a><a href="#quiz-0G010601" class="mini-link">0.G.01.06.01</a>
                        <a href="#quiz-0G010505" class="mini-link">0.G.01.05.05</a><a href="#quiz-0G010603" class="mini-link">0.G.01.06.03</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC H (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>H - NO E-LEARNING</button>
            </div>

            <!-- TOPIC I -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-i-bosun')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">I - KLQSMS TRAINING</button>
                <div id="elearning-i-bosun" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0I0109" class="mini-link">0.I.01.09</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC J -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-j-bosun')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">J - EMERGENCY RESPONSE</button>
                <div id="elearning-j-bosun" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0J0122" class="mini-link">0.J.01.22</a>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- COLUMN 2: ON-BOARD ASSESSMENT PANEL SECTION (RIGHT SIDE) -->
        <div style="flex: 1; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-weight: bold; font-size: 0.75rem; color: var(--secondary); text-transform: uppercase; border-bottom: 2px solid #edf2f7; padding-bottom: 6px; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
                <span>⚓</span> On-Board Assessment (BOSUN)
            </div>
            
            <!-- TOPIC A -->
            <div style="width: 100%;">
<button onclick="toggleSectionCodes('onboard-a-bosun')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">A - NAVIGATION</button>
                <div id="onboard-a-bosun" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0A0501" class="mini-link">0.A.05.01</a>
                        <a href="#quiz-0A0504" class="mini-link">0.A.05.04</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC B (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>B - NO ASSESSMENTS</button>
            </div>

            <!-- TOPIC C (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>C - NO ASSESSMENTS</button>
            </div>

            <!-- TOPIC D -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-d-bosun')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">D - Personnel Management</button>
                <div id="onboard-d-bosun" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0D0201" class="mini-link">0.D.02.01</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC E -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-e-bosun')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">E - SAFETY & SECURITY</button>
                <div id="onboard-e-bosun" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0E0105" class="mini-link">0.E.01.05</a><a href="#quiz-0E0113" class="mini-link">0.E.01.13</a>
                        <a href="#quiz-0E0106" class="mini-link">0.E.01.06</a><a href="#quiz-0E0115" class="mini-link">0.E.01.15</a>
                        <a href="#quiz-0E0111" class="mini-link">0.E.01.11</a><span></span>
                    </div>
                </div>
            </div>

            <!-- TOPIC F (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>F - NO ASSESSMENTS</button>
            </div>

            <!-- TOPIC G -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-g-bosun')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">G - MAINTENANCE & REPAIR</button>
                <div id="onboard-g-bosun" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0G010401" class="mini-link">0.G.01.04.01</a>
                        <a href="#quiz-0G010402" class="mini-link">0.G.01.04.02</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC H -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-h-bosun')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">H - MACHINERY & ELECTRICAL</button>
                <div id="onboard-h-bosun" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0H0809" class="mini-link">0.H.08.09</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC I (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>I - NO ASSESSMENTS</button>
            </div>

            <!-- TOPIC J -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-j-bosun')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">J - EMERGENCY RESPONSE</button>
                <div id="onboard-j-bosun" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0J0111" class="mini-link">0.J.01.11</a>

		    </div>
                </div>
            </div>
        </div>
    </div>
`;


// ===================================================================
// 🌐 GLOBAL AB INTERACTIVE TWIN-COLUMN COMPETENCY MATRIX DASHBOARD
// ===================================================================
var globalAbMatrixHTML = `
    <div style="display: flex; gap: 30px; margin-top: 12px; padding: 20px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; width: 100%;">
        
        <!-- KOLOM 1: E-LEARNING PANEL SECTION (LINKS) -->
        <div style="flex: 1; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-weight: bold; font-size: 0.75rem; color: var(--primary); text-transform: uppercase; border-bottom: 2px solid #edf2f7; padding-bottom: 6px; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
                <span>💻</span> E-Learning (AB)
            </div>
            
            <!-- TOPIC A -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-a-ab')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">A - NAVIGATION</button>
                <div id="elearning-a-ab" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0A0508" class="mini-link">0.A.05.08</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC B (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>B - NO E-LEARNING</button>
            </div>

            <!-- TOPIC C (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>C - NO E-LEARNING</button>
            </div>

            <!-- TOPIC D -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-d-ab')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">D - CREWING & MGMT</button>
                <div id="elearning-d-ab" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0D0115" class="mini-link">0.D.01.15</a><a href="#quiz-0D0413" class="mini-link">0.D.04.13</a>
                        <a href="#quiz-0D0116" class="mini-link">0.D.01.16</a><a href="#quiz-0D0415" class="mini-link">0.D.04.15</a>
                        <a href="#quiz-0D0117" class="mini-link">0.D.01.17</a><a href="#quiz-0D0417" class="mini-link">0.D.04.17</a>
                        <a href="#quiz-0D0216" class="mini-link">0.D.02.16</a><a href="#quiz-0D0419" class="mini-link">0.D.04.19</a>
                        <a href="#quiz-0D0218" class="mini-link">0.D.02.18</a><a href="#quiz-0D0425" class="mini-link">0.D.04.25</a>
                        <a href="#quiz-0D0305" class="mini-link">0.D.03.05</a><a href="#quiz-0D0426" class="mini-link">0.D.04.26</a>
                        <span></span><a href="#quiz-0D0429" class="mini-link">0.D.04.29</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC E -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-e-ab')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">E - SAFETY & SECURITY</button>
                <div id="elearning-e-ab" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0E0214" class="mini-link">0.E.02.14</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC F -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-f-ab')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">F - REGULATORY COMPLIANCE</button>
                <div id="elearning-f-ab" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0F040201" class="mini-link">0.F.04.02.01</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC G -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-g-ab')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">G - MAINTENANCE & REPAIR</button>
                <div id="elearning-g-ab" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0G010403" class="mini-link">0.G.01.04.03</a><a href="#quiz-0G010505" class="mini-link">0.G.01.05.05</a>
                        <a href="#quiz-0G010407" class="mini-link">0.G.01.04.07</a><a href="#quiz-0G010601" class="mini-link">0.G.01.06.01</a>
                        <span></span><a href="#quiz-0G010603" class="mini-link">0.G.01.06.03</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC H (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>H - NO E-LEARNING</button>
            </div>

            <!-- TOPIC I -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-i-ab')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">I - KLQSMS TRAINING</button>
                <div id="elearning-i-ab" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0I0109" class="mini-link">0.I.01.09</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC J -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-j-ab')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">J - EMERGENCY RESPONSE</button>
                <div id="elearning-j-ab" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0J0122" class="mini-link">0.J.01.22</a>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- KOLOM 2: ON-BOARD ASSESSMENT PANEL SECTION (RECHTS) -->
        <div style="flex: 1; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-weight: bold; font-size: 0.75rem; color: var(--secondary); text-transform: uppercase; border-bottom: 2px solid #edf2f7; padding-bottom: 6px; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
                <span>⚓</span> On-Board Assessment (AB)
            </div>
            
            <!-- TOPIC A -->
            <div style="width: 100%;">
<button onclick="toggleSectionCodes('onboard-a-ab')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">A - NAVIGATION</button>
                <div id="onboard-a-ab" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0A0501" class="mini-link">0.A.05.01</a>
                        <a href="#quiz-0A0504" class="mini-link">0.A.05.04</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC B (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>B - NO ASSESSMENTS</button>
            </div>

            <!-- TOPIC C (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>C - NO ASSESSMENTS</button>
            </div>

            <!-- TOPIC D (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>D - NO ASSESSMENTS</button>
            </div>

            <!-- TOPIC E -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-e-ab')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">E - SAFETY & SECURITY</button>
                <div id="onboard-e-ab" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0E0101" class="mini-link">0.E.01.01</a><a href="#quiz-0E0105" class="mini-link">0.E.01.05</a>
                        <a href="#quiz-0E0102" class="mini-link">0.E.01.02</a><a href="#quiz-0E0106" class="mini-link">0.E.01.06</a>
                        <a href="#quiz-0E0103" class="mini-link">0.E.01.03</a><a href="#quiz-0E0111" class="mini-link">0.E.01.11</a>
                        <a href="#quiz-0E0104" class="mini-link">0.E.01.04</a><a href="#quiz-0E0113" class="mini-link">0.E.01.13</a>
                        <span></span><a href="#quiz-0E0115" class="mini-link">0.E.01.15</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC F (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>F - NO ASSESSMENTS</button>
            </div>

            <!-- TOPIC G (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>G - NO ASSESSMENTS</button>
            </div>

            <!-- TOPIC H (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>H - NO ASSESSMENTS</button>
            </div>

            <!-- TOPIC I (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>I - NO ASSESSMENTS</button>
            </div>

            <!-- TOPIC J -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-j-ab')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">J - EMERGENCY RESPONSE</button>
                <div id="onboard-j-ab" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0J0111" class="mini-link">0.J.01.11</a>

		   </div>
                </div>
            </div>
        </div>
    </div>
`;


// ===================================================================
// 🌐 GLOBAL OS INTERACTIVE TWIN-COLUMN COMPETENCY MATRIX DASHBOARD
// ===================================================================
var globalOsMatrixHTML = `
    <div style="display: flex; gap: 30px; margin-top: 12px; padding: 20px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; width: 100%;">
        
        <!-- KOLOM 1: E-LEARNING PANEL SECTION (LINKS) -->
        <div style="flex: 1; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-weight: bold; font-size: 0.75rem; color: var(--primary); text-transform: uppercase; border-bottom: 2px solid #edf2f7; padding-bottom: 6px; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
                <span>💻</span> E-Learning (OS)
            </div>
            
            <!-- TOPIC A (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>A - NO E-LEARNING</button>
            </div>

            <!-- TOPIC B (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>B - NO E-LEARNING</button>
            </div>

            <!-- TOPIC C (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>C - NO E-LEARNING</button>
            </div>

            <!-- TOPIC D -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-d-os')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">D - CREWING & MGMT</button>
                <div id="elearning-d-os" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0D0115" class="mini-link">0.D.01.15</a><a href="#quiz-0D0413" class="mini-link">0.D.04.13</a>
                        <a href="#quiz-0D0116" class="mini-link">0.D.01.16</a><a href="#quiz-0D0415" class="mini-link">0.D.04.15</a>
                        <a href="#quiz-0D0117" class="mini-link">0.D.01.17</a><a href="#quiz-0D0417" class="mini-link">0.D.04.17</a>
                        <a href="#quiz-0D0216" class="mini-link">0.D.02.16</a><a href="#quiz-0D0419" class="mini-link">0.D.04.19</a>
                        <a href="#quiz-0D0218" class="mini-link">0.D.02.18</a><a href="#quiz-0D0425" class="mini-link">0.D.04.25</a>
                        <a href="#quiz-0D0305" class="mini-link">0.D.03.05</a><a href="#quiz-0D0426" class="mini-link">0.D.04.26</a>
                        <span></span><a href="#quiz-0D0429" class="mini-link">0.D.04.29</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC E -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-e-os')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">E - SAFETY & SECURITY</button>
                <div id="elearning-e-os" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0E0214" class="mini-link">0.E.02.14</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC F -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-f-os')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">F - REGULATORY COMPLIANCE</button>
                <div id="elearning-f-os" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0F040201" class="mini-link">0.F.04.02.01</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC G -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-g-os')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">G - MAINTENANCE & REPAIR</button>
                <div id="elearning-g-os" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0G010505" class="mini-link">0.G.01.05.05</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC H (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>H - NO E-LEARNING</button>
            </div>

            <!-- TOPIC I -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-i-os')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">I - KLQSMS TRAINING</button>
                <div id="elearning-i-os" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0I0109" class="mini-link">0.I.01.09</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC J -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('elearning-j-os')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">J - EMERGENCY RESPONSE</button>
                <div id="elearning-j-os" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0J0122" class="mini-link">0.J.01.22</a>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- KOLOM 2: ON-BOARD ASSESSMENT PANEL SECTION (RECHTS) -->
        <div style="flex: 1; display: flex; flex-direction: column; gap: 10px;">
            <div style="font-weight: bold; font-size: 0.75rem; color: var(--secondary); text-transform: uppercase; border-bottom: 2px solid #edf2f7; padding-bottom: 6px; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
                <span>⚓</span> On-Board Assessment (OS)
            </div>
            
            <!-- TOPIC A (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>A - NO ASSESSMENTS</button>
            </div>

            <!-- TOPIC B (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>B - NO ASSESSMENTS</button>
            </div>

            <!-- TOPIC C (Disabled) -->
            <div style="width: 100%;">
 <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>C - NO ASSESSMENTS</button>
            </div>

            <!-- TOPIC D (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>D - NO ASSESSMENTS</button>
            </div>

            <!-- TOPIC E -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-e-os')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">E - SAFETY & SECURITY</button>
                <div id="onboard-e-os" style="display: none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 25px; width: 100%;">
                        <a href="#quiz-0E0101" class="mini-link">0.E.01.01</a><a href="#quiz-0E0105" class="mini-link">0.E.01.05</a>
                        <a href="#quiz-0E0102" class="mini-link">0.E.01.02</a><a href="#quiz-0E0106" class="mini-link">0.E.01.06</a>
                        <a href="#quiz-0E0103" class="mini-link">0.E.01.03</a><a href="#quiz-0E0111" class="mini-link">0.E.01.11</a>
                        <a href="#quiz-0E0104" class="mini-link">0.E.01.04</a><a href="#quiz-0E0113" class="mini-link">0.E.01.13</a>
                        <span></span><a href="#quiz-0E0115" class="mini-link">0.E.01.15</a>
                    </div>
                </div>
            </div>

            <!-- TOPIC F (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>F - NO ASSESSMENTS</button>
            </div>

            <!-- TOPIC G (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>G - NO ASSESSMENTS</button>
            </div>

            <!-- TOPIC H (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>H - NO ASSESSMENTS</button>
            </div>

            <!-- TOPIC I (Disabled) -->
            <div style="width: 100%;">
                <button style="width: 100%; text-align: center; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: #a0aec0; margin-bottom: 4px; text-transform: uppercase; cursor: not-allowed;" disabled>I - NO ASSESSMENTS</button>
            </div>

            <!-- TOPIC J -->
            <div style="width: 100%;">
                <button onclick="toggleSectionCodes('onboard-j-os')" style="width: 100%; text-align: center; background: #ffffff; border: 2px solid #2c3e50; padding: 8px 10px; font-size: 0.85rem; font-weight: bold; border-radius: 4px; color: var(--text); margin-bottom: 4px; text-transform: uppercase; cursor: pointer;">J - EMERGENCY RESPONSE</button>
                <div id="onboard-j-os" style="none; padding: 15px; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 4px; margin-bottom: 8px;">
                    <div style="display: flex; flex-direction: column; gap: 5px; width: 100%;">
                        <a href="#quiz-0J0111" class="mini-link">0.J.01.11</a>

		   </div>
                </div>
            </div>
        </div>
    </div>
`;
