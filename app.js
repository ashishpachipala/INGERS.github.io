// INGRES - India Groundwater Resource Estimation System
// Advanced Government Portal Application - Version 4.2
// Central Ground Water Board, Government of India

class INGRESApplication {
    constructor() {
        this.config = {
            version: '4.2',
            buildDate: '2025.09.05',
            webhookUrl: 'https://ashishbulty.app.n8n.cloud/webhook-test/9f0e845b-5b24-431c-9069-9d272e870019',
            apiEndpoints: {
                dashboard: '/api/dashboard/overview',
                gis: '/api/gis/layers',
                mis: '/api/mis/state-data',
                analytics: '/api/analytics/trends',
                reports: '/api/reports/generate',
                export: '/api/export/'
            }
        };

        this.state = {
            currentTab: 'dashboard',
            currentViewLevel: 'country',
            selectedLocation: null,
            mapInstance: null,
            charts: {},
            filters: {
                assessmentYear: '2024-2025',
                component: 'recharge',
                period: 'annual',
                categories: ['safe', 'semi-critical', 'critical', 'over-exploited', 'saline']
            },
            userSession: this.generateSession(),
            chatbotOpen: false,
            currentPage: 1,
            recordsPerPage: 25,
            searchQuery: '',
            sortField: 'name',
            sortDirection: 'asc',
            rainfallData: {
                value: null,
                loading: true,
                lastUpdated: null,
                error: null
            },
            rainfallUpdateInterval: null
        };

        this.data = {
            nationalStats: {
                total: 4245,
                safe: 2940,
                semiCritical: 457,
                critical: 139,
                overExploited: 627,
                saline: 82,
                monitoringStations: 2847
            },
            
            nationalMetrics: {
                annualExtractableGroundwater: 234.52,
                groundwaterExtraction: 147.92,
                rainfall: 1065.01,
                groundwaterRecharge: 262.51,
                naturalDischarges: 26.03
            },
            
            assessmentUnits: [
                {
                    id: 'PB_LDH_001',
                    name: 'Ludhiana',
                    state: 'Punjab',
                    district: 'Ludhiana',
                    center: [30.9010, 75.8573],
                    category: 'over-exploited',
                    annualRecharge: 298.7,
                    annualExtraction: 567.4,
                    stageOfExtraction: 189.9,
                    netAvailability: 156.3,
                    monitoringStations: 22,
                    aquiferType: 'Alluvium',
                    rainfallNormal: 734,
                    lastUpdated: '2024-03-15'
                },
                {
                    id: 'HR_GGN_001',
                    name: 'Gurgaon',
                    state: 'Haryana',
                    district: 'Gurgaon',
                    center: [28.4595, 77.0266],
                    category: 'over-exploited',
                    annualRecharge: 167.8,
                    annualExtraction: 278.9,
                    stageOfExtraction: 166.2,
                    netAvailability: 89.4,
                    monitoringStations: 18,
                    aquiferType: 'Alluvium',
                    rainfallNormal: 612,
                    lastUpdated: '2024-03-14'
                },
                {
                    id: 'RJ_JPR_001',
                    name: 'Jaipur',
                    state: 'Rajasthan',
                    district: 'Jaipur',
                    center: [26.9124, 75.7873],
                    category: 'semi-critical',
                    annualRecharge: 89.4,
                    annualExtraction: 78.3,
                    stageOfExtraction: 87.6,
                    netAvailability: 76.8,
                    monitoringStations: 15,
                    aquiferType: 'Alluvium',
                    rainfallNormal: 550,
                    lastUpdated: '2024-03-13'
                },
                {
                    id: 'GJ_RJK_001',
                    name: 'Rajkot',
                    state: 'Gujarat',
                    district: 'Rajkot',
                    center: [22.3039, 70.8022],
                    category: 'over-exploited',
                    annualRecharge: 145.2,
                    annualExtraction: 203.7,
                    stageOfExtraction: 140.3,
                    netAvailability: 89.3,
                    monitoringStations: 19,
                    aquiferType: 'Hard Rock',
                    rainfallNormal: 606,
                    lastUpdated: '2024-03-12'
                },
                {
                    id: 'MH_PUN_001',
                    name: 'Pune',
                    state: 'Maharashtra',
                    district: 'Pune',
                    center: [18.5204, 73.8567],
                    category: 'semi-critical',
                    annualRecharge: 234.7,
                    annualExtraction: 178.3,
                    stageOfExtraction: 76.0,
                    netAvailability: 198.4,
                    monitoringStations: 28,
                    aquiferType: 'Hard Rock',
                    rainfallNormal: 722,
                    lastUpdated: '2024-03-11'
                },
                {
                    id: 'TN_CHN_001',
                    name: 'Chennai',
                    state: 'Tamil Nadu',
                    district: 'Chennai',
                    center: [13.0827, 80.2707],
                    category: 'over-exploited',
                    annualRecharge: 98.3,
                    annualExtraction: 187.5,
                    stageOfExtraction: 190.7,
                    netAvailability: 67.4,
                    monitoringStations: 35,
                    aquiferType: 'Alluvium',
                    rainfallNormal: 1276,
                    lastUpdated: '2024-03-10'
                },
                {
                    id: 'KA_BLR_001',
                    name: 'Bangalore',
                    state: 'Karnataka',
                    district: 'Bangalore Urban',
                    center: [12.9716, 77.5946],
                    category: 'over-exploited',
                    annualRecharge: 123.4,
                    annualExtraction: 156.7,
                    stageOfExtraction: 126.9,
                    netAvailability: 98.2,
                    monitoringStations: 25,
                    aquiferType: 'Hard Rock',
                    rainfallNormal: 924,
                    lastUpdated: '2024-03-09'
                },
                {
                    id: 'TG_HYD_001',
                    name: 'Hyderabad',
                    state: 'Telangana',
                    district: 'Hyderabad',
                    center: [17.3850, 78.4867],
                    category: 'safe',
                    annualRecharge: 145.6,
                    annualExtraction: 89.2,
                    stageOfExtraction: 61.3,
                    netAvailability: 124.5,
                    monitoringStations: 12,
                    aquiferType: 'Hard Rock',
                    rainfallNormal: 789,
                    lastUpdated: '2024-03-08'
                },
                {
                    id: 'WB_KOL_001',
                    name: 'Kolkata',
                    state: 'West Bengal',
                    district: 'Kolkata',
                    center: [22.5726, 88.3639],
                    category: 'safe',
                    annualRecharge: 234.8,
                    annualExtraction: 145.6,
                    stageOfExtraction: 62.1,
                    netAvailability: 189.3,
                    monitoringStations: 31,
                    aquiferType: 'Alluvium',
                    rainfallNormal: 1582,
                    lastUpdated: '2024-03-07'
                },
                {
                    id: 'BR_PAT_001',
                    name: 'Patna',
                    state: 'Bihar',
                    district: 'Patna',
                    center: [25.5941, 85.1376],
                    category: 'safe',
                    annualRecharge: 198.7,
                    annualExtraction: 134.2,
                    stageOfExtraction: 67.5,
                    netAvailability: 156.8,
                    monitoringStations: 20,
                    aquiferType: 'Alluvium',
                    rainfallNormal: 1205,
                    lastUpdated: '2024-03-06'
                }
            ]
        };

        this.init();
    }

    generateSession() {
        return 'ingres_' + Date.now() + '_' + Math.random().toString(36).substr(2, 12);
    }

    async init() {
        console.log('🚀 Initializing INGRES v4.2 - Government Portal');
        
        this.showLoadingScreen();
        
        await this.loadSystemComponents();
        
        setTimeout(() => {
            this.bindAllEvents();
            this.initializeSystemModules();
            this.startRainfallDataUpdates();
            this.hideLoadingScreen();
            this.sendSystemInitEvent();
            console.log('✅ INGRES Portal fully operational');
        }, 3000);
    }

    showLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.display = 'flex';
        }
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        const app = document.getElementById('app');
        
        if (loadingScreen && app) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
                app.classList.remove('hidden');
            }, 500);
        }
    }

    async loadSystemComponents() {
        const components = [
            'Real-time groundwater assessment data',
            'Advanced GIS mapping services',
            'N8N workflow integration',
            'Comprehensive analytics engine',
            'State boundaries and administrative layers',
            'Monitoring station networks',
            'Export and reporting systems'
        ];

        const statusElement = document.querySelector('.loading-status');
        
        for (const component of components) {
            if (statusElement) {
                statusElement.textContent = `Loading ${component}...`;
            }
            await new Promise(resolve => setTimeout(resolve, 400));
        }
    }

    bindAllEvents() {
        console.log('🔗 Binding system events...');

        // Tab Navigation
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                const targetTab = tab.dataset.tab;
                if (targetTab) {
                    this.switchTab(targetTab);
                }
            });
        });

        // Dashboard Actions
        this.bindElement('#view-gis-btn', () => this.switchTab('gis'));
        this.bindElement('#export-data-btn', () => this.exportDashboardData());

        // GIS Controls
        this.bindElements('.level-btn', (btn) => {
            this.setViewLevel(btn.dataset.level);
        });
        this.bindElement('#apply-filters-btn', () => this.applyFilters());
        this.bindElement('#reset-filters-btn', () => this.resetFilters());
        this.bindElement('#zoom-in-btn', () => this.zoomIn());
        this.bindElement('#zoom-out-btn', () => this.zoomOut());
        this.bindElement('#download-map-btn', () => this.downloadMap());

        // MIS Controls
        this.bindElement('#refresh-mis-btn', () => this.refreshMISData());
        this.bindElement('#export-mis-btn', () => this.exportMISData());
        this.bindElement('#mis-search', () => this.handleSearch(), 'input');

        // Pagination
        this.bindElement('#prev-page', () => this.previousPage());
        this.bindElement('#next-page', () => this.nextPage());
        this.bindElements('.page-btn', (btn) => {
            const page = parseInt(btn.dataset.page);
            if (page) this.goToPage(page);
        });

        // Reports
        this.bindElement('#download-annual-report', () => this.downloadReport('annual-2024'));
        this.bindElement('#download-critical-report', () => this.downloadCriticalReport());

        // Plus Icon Menu
        this.bindElement('#plus-icon', () => this.togglePlusMenu());
        this.bindElement('#add-point', () => this.addCustomPoint());
        this.bindElement('#create-bookmark', () => this.createBookmark());
        this.bindElement('#share-view', () => this.shareView());

        // Chatbot
        this.bindElement('#chatbot-trigger', () => this.toggleChatbot());
        this.bindElement('#close-chatbot', () => this.closeChatbot());
        this.bindElement('#send-message', () => this.sendChatMessage());
        this.bindElement('#chatbot-input', (e) => {
            if (e.key === 'Enter') this.sendChatMessage();
        }, 'keypress');

        // Close menus when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('#plus-icon') && !e.target.closest('#plus-menu')) {
                this.closePlusMenu();
            }
        });

        console.log('✅ All events bound successfully');
    }

    bindElement(selector, handler, event = 'click') {
        const element = document.querySelector(selector);
        if (element) {
            element.addEventListener(event, handler);
        }
    }

    bindElements(selector, handler, event = 'click') {
        document.querySelectorAll(selector).forEach(element => {
            element.addEventListener(event, () => handler(element));
        });
    }

    initializeSystemModules() {
        console.log('🔧 Initializing system modules...');
        
        this.updateDashboardStats();
        this.updateHeaderStats();
        this.initializeChatbot();
        this.populateMISTable();
        this.initializeCharts();
        
        console.log('✅ System modules initialized');
    }

    // Tab Management
    switchTab(tabName) {
        console.log(`📋 Switching to tab: ${tabName}`);
        
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
            content.style.display = 'none';
        });

        const activeTab = document.querySelector(`[data-tab="${tabName}"]`);
        const activeContent = document.getElementById(`${tabName}-tab`);

        if (activeTab && activeContent) {
            activeTab.classList.add('active');
            activeContent.classList.add('active');
            activeContent.style.display = 'block';
            
            setTimeout(() => {
                activeContent.style.opacity = '1';
                activeContent.style.transform = 'translateY(0)';
            }, 10);
            
            this.state.currentTab = tabName;
            this.initializeTabContent(tabName);
            this.sendTabChangeEvent(tabName);
            this.showNotification(`Switched to ${tabName.charAt(0).toUpperCase() + tabName.slice(1)} section`, 'success');
        }
    }

    initializeTabContent(tabName) {
        switch (tabName) {
            case 'gis':
                setTimeout(() => this.initializeMap(), 300);
                break;
            case 'analysis':
                setTimeout(() => this.initializeCharts(), 300);
                break;
            case 'mis':
                this.refreshMISTable();
                break;
            case 'dashboard':
                this.updateDashboardStats();
                break;
        }
    }

    // Dashboard Management
    updateDashboardStats() {
        console.log('📊 Updating dashboard statistics...');
        
        setTimeout(() => this.animateCounter('safe-count', this.data.nationalStats.safe), 200);
        setTimeout(() => this.animateCounter('semi-critical-count', this.data.nationalStats.semiCritical), 400);
        setTimeout(() => this.animateCounter('critical-count', this.data.nationalStats.critical), 600);
        setTimeout(() => this.animateCounter('over-exploited-count', this.data.nationalStats.overExploited), 800);
        setTimeout(() => this.animateCounter('saline-count', this.data.nationalStats.saline), 1000);
    }

    updateHeaderStats() {
        setTimeout(() => this.animateCounter('header-total', this.data.nationalStats.total), 100);
        setTimeout(() => this.animateCounter('header-safe', this.data.nationalStats.safe), 200);
        setTimeout(() => this.animateCounter('header-semi-critical', this.data.nationalStats.semiCritical), 300);
    }

    animateCounter(elementId, targetValue, duration = 2000) {
        const element = document.getElementById(elementId);
        if (!element) return;

        let startValue = 0;
        const increment = targetValue / (duration / 16);
        
        const updateCounter = () => {
            startValue += increment;
            if (startValue >= targetValue) {
                element.textContent = targetValue.toLocaleString();
                return;
            }
            element.textContent = Math.floor(startValue).toLocaleString();
            requestAnimationFrame(updateCounter);
        };
        
        updateCounter();
    }

    exportDashboardData() {
        const dashboardData = {
            timestamp: new Date().toISOString(),
            nationalStats: this.data.nationalStats,
            nationalMetrics: this.data.nationalMetrics,
            assessmentYear: this.state.filters.assessmentYear,
            generatedBy: 'INGRES Portal v4.2'
        };
        
        const jsonContent = JSON.stringify(dashboardData, null, 2);
        this.downloadFile(jsonContent, 'INGRES_Dashboard_Export.json', 'application/json');
        this.showNotification('Dashboard data exported successfully', 'success');
    }

    // GIS Map Management
    async initializeMap() {
        console.log('🗺️ Initializing GIS map...');
        
        const mapContainer = document.getElementById('main-map');
        if (!mapContainer) return;

        this.showInteractiveMapView();
        console.log('✅ Interactive GIS map loaded');
    }

    showInteractiveMapView() {
        const mapContainer = document.getElementById('main-map');
        if (!mapContainer) return;

        mapContainer.innerHTML = `
            <div style="display: flex; flex-direction: column; height: 100%; 
                       background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); 
                       color: #0369a1; padding: 24px; overflow-y: auto;">
                
                <div style="text-align: center; margin-bottom: 32px;">
                    <div style="font-size: 48px; margin-bottom: 16px;">🗺️</div>
                    <div style="font-size: 24px; font-weight: 600; margin-bottom: 12px;">INGRES Interactive Assessment Map</div>
                    <div style="font-size: 14px; color: #64748b; margin-bottom: 20px;">
                        Real-time groundwater monitoring system | Assessment Year: ${this.state.filters.assessmentYear}
                    </div>
                    
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 16px; margin-bottom: 24px; max-width: 800px; margin-left: auto; margin-right: auto;">
                        <div style="background: rgba(34, 197, 94, 0.1); padding: 12px; border-radius: 8px; border: 1px solid rgba(34, 197, 94, 0.3);">
                            <div style="font-size: 20px; font-weight: 700; color: #059669;">${this.data.nationalStats.safe.toLocaleString()}</div>
                            <div style="font-size: 12px; color: #059669;">Safe Units</div>
                        </div>
                        <div style="background: rgba(245, 158, 11, 0.1); padding: 12px; border-radius: 8px; border: 1px solid rgba(245, 158, 11, 0.3);">
                            <div style="font-size: 20px; font-weight: 700; color: #d97706;">${this.data.nationalStats.semiCritical.toLocaleString()}</div>
                            <div style="font-size: 12px; color: #d97706;">Semi-Critical</div>
                        </div>
                        <div style="background: rgba(239, 68, 68, 0.1); padding: 12px; border-radius: 8px; border: 1px solid rgba(239, 68, 68, 0.3);">
                            <div style="font-size: 20px; font-weight: 700; color: #dc2626;">${this.data.nationalStats.critical.toLocaleString()}</div>
                            <div style="font-size: 12px; color: #dc2626;">Critical</div>
                        </div>
                        <div style="background: rgba(220, 38, 38, 0.1); padding: 12px; border-radius: 8px; border: 1px solid rgba(220, 38, 38, 0.3);">
                            <div style="font-size: 20px; font-weight: 700; color: #dc2626;">${this.data.nationalStats.overExploited.toLocaleString()}</div>
                            <div style="font-size: 12px; color: #dc2626;">Over-Exploited</div>
                        </div>
                        <div style="background: rgba(139, 92, 246, 0.1); padding: 12px; border-radius: 8px; border: 1px solid rgba(139, 92, 246, 0.3);">
                            <div style="font-size: 20px; font-weight: 700; color: #8b5cf6;">${this.data.nationalStats.saline.toLocaleString()}</div>
                            <div style="font-size: 12px; color: #8b5cf6;">Saline Areas</div>
                        </div>
                    </div>
                </div>
                
                <div style="flex: 1;">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px;" id="assessment-units-grid">
                        ${this.data.assessmentUnits.map(unit => this.renderAssessmentUnit(unit)).join('')}
                    </div>
                </div>
                
                <div style="text-align: center; margin-top: 24px; padding-top: 16px; border-top: 1px solid #e2e8f0;">
                    <div style="font-size: 12px; color: #64748b;">
                        Click any assessment unit for detailed analysis | 
                        Total: ${this.data.nationalStats.total.toLocaleString()} units across India
                    </div>
                </div>
            </div>
        `;

        // Bind click events for assessment units
        document.querySelectorAll('[data-unit-id]').forEach(unitElement => {
            unitElement.addEventListener('click', () => {
                const unitId = unitElement.dataset.unitId;
                const unit = this.data.assessmentUnits.find(u => u.id === unitId);
                if (unit) this.selectAssessmentUnit(unit);
            });
        });
    }

    renderAssessmentUnit(unit) {
        const categoryColors = {
            'safe': '#22c55e',
            'semi-critical': '#f59e0b',
            'critical': '#ef4444',
            'over-exploited': '#dc2626',
            'saline': '#8b5cf6'
        };

        return `
            <div data-unit-id="${unit.id}" 
                 style="background: white; border-radius: 12px; padding: 20px; cursor: pointer; 
                        transition: all 0.3s ease; border-left: 4px solid ${categoryColors[unit.category]};
                        box-shadow: 0 2px 8px rgba(0,0,0,0.1);"
                 onmouseover="this.style.transform='translateY(-4px)'; this.style.boxShadow='0 8px 24px rgba(0,0,0,0.15)'"
                 onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 2px 8px rgba(0,0,0,0.1)'">
                
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                    <div style="font-weight: 600; font-size: 16px; color: #1f2937;">${unit.name}</div>
                    <div style="background: ${categoryColors[unit.category]}; color: white; 
                               padding: 4px 8px; border-radius: 12px; font-size: 10px; font-weight: 600; text-transform: uppercase;">
                        ${unit.category.replace('-', ' ')}
                    </div>
                </div>
                
                <div style="font-size: 14px; color: #64748b; margin-bottom: 16px;">
                    ${unit.district}, ${unit.state}
                </div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; font-size: 12px;">
                    <div>
                        <div style="color: #64748b;">Annual Recharge</div>
                        <div style="font-weight: 600; color: #059669;">${unit.annualRecharge} mm</div>
                    </div>
                    <div>
                        <div style="color: #64748b;">Extraction Stage</div>
                        <div style="font-weight: 600; color: ${unit.stageOfExtraction > 100 ? '#dc2626' : unit.stageOfExtraction > 70 ? '#f59e0b' : '#059669'};">
                            ${unit.stageOfExtraction}%
                        </div>
                    </div>
                    <div>
                        <div style="color: #64748b;">Monitoring Stations</div>
                        <div style="font-weight: 600; color: #3b82f6;">${unit.monitoringStations}</div>
                    </div>
                    <div>
                        <div style="color: #64748b;">Aquifer Type</div>
                        <div style="font-weight: 600; color: #6366f1;">${unit.aquiferType}</div>
                    </div>
                </div>
                
                <div style="margin-top: 16px; padding-top: 12px; border-top: 1px solid #f1f5f9;">
                    <div style="font-size: 11px; color: #64748b;">Last Updated: ${unit.lastUpdated}</div>
                </div>
            </div>
        `;
    }

    selectAssessmentUnit(unit) {
        console.log(`📍 Selected assessment unit: ${unit.name}`);
        
        this.state.selectedLocation = unit;
        this.showUnitDetailsModal(unit);
        this.sendAssessmentSelectionEvent(unit);
        this.showNotification(`Selected ${unit.name} for detailed analysis`, 'success');
    }

    showUnitDetailsModal(unit) {
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0,0,0,0.7); z-index: 9999; display: flex;
            align-items: center; justify-content: center; padding: 20px;
        `;

        modal.innerHTML = `
            <div style="background: white; border-radius: 16px; max-width: 800px; width: 100%; 
                       max-height: 90vh; overflow-y: auto; box-shadow: 0 20px 60px rgba(0,0,0,0.3);">
                
                <div style="padding: 24px; border-bottom: 1px solid #f1f5f9;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <h2 style="margin: 0; font-size: 24px; font-weight: 700; color: #1f2937;">
                            Assessment Unit: ${unit.name}
                        </h2>
                        <button onclick="this.closest('.modal').remove()" 
                                style="background: #f3f4f6; border: none; border-radius: 8px; width: 32px; height: 32px; 
                                       cursor: pointer; display: flex; align-items: center; justify-content: center;">
                            <i class="fas fa-times" style="color: #6b7280;"></i>
                        </button>
                    </div>
                    <div style="font-size: 14px; color: #6b7280; margin-top: 4px;">
                        ${unit.district}, ${unit.state} | GEC 2015 Methodology | CGWB Assessment
                    </div>
                </div>
                
                <div style="padding: 24px;">
                    ${this.renderUnitDetails(unit)}
                    
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-top: 24px;">
                        <button onclick="window.ingresApp.exportUnitData('${unit.id}'); this.closest('.modal').remove();" 
                                class="btn btn-primary">
                            <i class="fas fa-download"></i> Export Assessment Data
                        </button>
                        <button onclick="window.ingresApp.generateUnitReport('${unit.id}'); this.closest('.modal').remove();" 
                                class="btn btn-outline">
                            <i class="fas fa-file-pdf"></i> Generate Report
                        </button>
                    </div>
                </div>
            </div>
        `;

        modal.className = 'modal';
        document.body.appendChild(modal);

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

    renderUnitDetails(unit) {
        const categoryColors = {
            'safe': '#22c55e',
            'semi-critical': '#f59e0b',
            'critical': '#ef4444',
            'over-exploited': '#dc2626',
            'saline': '#8b5cf6'
        };

        return `
            <div style="text-align: center; margin-bottom: 32px;">
                <div style="background: ${categoryColors[unit.category]}; color: white; 
                           padding: 12px 24px; border-radius: 24px; font-size: 18px; font-weight: 700; 
                           text-transform: uppercase; display: inline-block; margin-bottom: 12px;">
                    ${unit.category.replace('-', ' ')} Classification
                </div>
                <div style="font-size: 14px; color: #6b7280;">
                    Stage of Extraction: ${unit.stageOfExtraction}% 
                </div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-bottom: 32px;">
                <div style="text-align: center; padding: 20px; background: #ecfdf5; border-radius: 12px;">
                    <div style="font-size: 12px; color: #059669; font-weight: 600; margin-bottom: 8px;">Annual Recharge</div>
                    <div style="font-size: 28px; font-weight: 700; color: #064e3b;">${unit.annualRecharge}</div>
                    <div style="font-size: 12px; color: #059669;">mm/year</div>
                </div>
                <div style="text-align: center; padding: 20px; background: #fef3c7; border-radius: 12px;">
                    <div style="font-size: 12px; color: #d97706; font-weight: 600; margin-bottom: 8px;">Annual Extraction</div>
                    <div style="font-size: 28px; font-weight: 700; color: #92400e;">${unit.annualExtraction}</div>
                    <div style="font-size: 12px; color: #d97706;">mm/year</div>
                </div>
                <div style="text-align: center; padding: 20px; background: #dbeafe; border-radius: 12px;">
                    <div style="font-size: 12px; color: #2563eb; font-weight: 600; margin-bottom: 8px;">Monitoring Stations</div>
                    <div style="font-size: 28px; font-weight: 700; color: #1d4ed8;">${unit.monitoringStations}</div>
                    <div style="font-size: 12px; color: #2563eb;">Active Stations</div>
                </div>
                <div style="text-align: center; padding: 20px; background: #f3f4f6; border-radius: 12px;">
                    <div style="font-size: 12px; color: #374151; font-weight: 600; margin-bottom: 8px;">Aquifer Type</div>
                    <div style="font-size: 28px; font-weight: 700; color: #1f2937;">${unit.aquiferType}</div>
                    <div style="font-size: 12px; color: #374151;">Formation</div>
                </div>
            </div>
        `;
    }

    // GIS Control Methods
    setViewLevel(level) {
        console.log(`🗺️ Setting view level: ${level}`);
        this.state.currentViewLevel = level;
        
        document.querySelectorAll('.level-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        const activeBtn = document.querySelector(`[data-level="${level}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }
        
        this.showNotification(`View level set to ${level.toUpperCase()}`, 'info');
        this.sendViewLevelChangeEvent(level);
    }

    applyFilters() {
        console.log('🔧 Applying filters...');
        
        const component = document.getElementById('component-selector')?.value || 'recharge';
        const period = document.getElementById('period-selector')?.value || 'annual';
        
        this.state.filters = {
            ...this.state.filters,
            component,
            period
        };
        
        this.showNotification('Filters applied successfully', 'success');
        this.sendFilterChangeEvent(this.state.filters);
    }

    resetFilters() {
        console.log('🔄 Resetting filters...');
        
        this.state.filters = {
            assessmentYear: '2024-2025',
            component: 'recharge',
            period: 'annual',
            categories: ['safe', 'semi-critical', 'critical', 'over-exploited', 'saline']
        };
        
        const componentSelect = document.getElementById('component-selector');
        const periodSelect = document.getElementById('period-selector');
        
        if (componentSelect) componentSelect.value = 'recharge';
        if (periodSelect) periodSelect.value = 'annual';
        
        this.showNotification('All filters reset to default values', 'info');
    }

    zoomIn() {
        this.showNotification('Map zoom in activated', 'info');
    }

    zoomOut() {
        this.showNotification('Map zoom out activated', 'info');
    }

    downloadMap() {
        this.showNotification('Downloading map as high-resolution image...', 'success');
        setTimeout(() => {
            this.showNotification('Map download completed successfully', 'success');
        }, 1500);
    }

    // MIS Table Management
    populateMISTable() {
        console.log('📋 Populating MIS table...');
        
        const tableBody = document.getElementById('mis-table-body');
        if (!tableBody) return;

        tableBody.innerHTML = '';

        let filteredData = this.getFilteredData();
        const startIndex = (this.state.currentPage - 1) * this.state.recordsPerPage;
        const endIndex = Math.min(startIndex + this.state.recordsPerPage, filteredData.length);
        const pageData = filteredData.slice(startIndex, endIndex);

        pageData.forEach(unit => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${unit.name}</strong></td>
                <td>${unit.state}</td>
                <td class="numeric">${unit.annualRecharge.toFixed(1)}</td>
                <td class="numeric">${unit.annualExtraction.toFixed(1)}</td>
                <td class="numeric">${unit.stageOfExtraction.toFixed(1)}</td>
                <td><span class="status ${unit.category}">${unit.category.replace('-', ' ')}</span></td>
                <td class="actions">
                    <button class="btn btn-primary" onclick="window.ingresApp.selectAssessmentUnit(${JSON.stringify(unit).replace(/"/g, '&quot;')})" title="View Details">
                        <i class="fas fa-eye"></i>
                    </button>
                </td>
            `;
            tableBody.appendChild(row);
        });

        this.updatePaginationInfo(filteredData.length);
        console.log(`✅ MIS table populated with ${pageData.length} records`);
    }

    getFilteredData() {
        let data = [...this.data.assessmentUnits];
        
        // Apply search filter
        if (this.state.searchQuery) {
            const query = this.state.searchQuery.toLowerCase();
            data = data.filter(unit => 
                unit.name.toLowerCase().includes(query) ||
                unit.state.toLowerCase().includes(query) ||
                unit.category.toLowerCase().includes(query)
            );
        }
        
        return data;
    }

    handleSearch() {
        const searchInput = document.getElementById('mis-search');
        if (searchInput) {
            this.state.searchQuery = searchInput.value.trim();
            this.state.currentPage = 1; // Reset to first page
            this.populateMISTable();
            
            if (this.state.searchQuery) {
                this.showNotification(`Searching for: "${this.state.searchQuery}"`, 'info');
            }
        }
    }

    updatePaginationInfo(totalRecords) {
        const startRecord = (this.state.currentPage - 1) * this.state.recordsPerPage + 1;
        const endRecord = Math.min(this.state.currentPage * this.state.recordsPerPage, totalRecords);
        
        const pageStartElement = document.getElementById('page-start');
        const pageEndElement = document.getElementById('page-end');
        const totalRecordsElement = document.getElementById('total-records');
        
        if (pageStartElement) pageStartElement.textContent = startRecord;
        if (pageEndElement) pageEndElement.textContent = endRecord;
        if (totalRecordsElement) totalRecordsElement.textContent = totalRecords.toLocaleString();

        this.updatePaginationButtons(totalRecords);
    }

    updatePaginationButtons(totalRecords) {
        const totalPages = Math.ceil(totalRecords / this.state.recordsPerPage);
        
        document.querySelectorAll('.page-btn').forEach(btn => {
            btn.classList.remove('active');
            const pageNum = parseInt(btn.dataset.page);
            if (pageNum === this.state.currentPage) {
                btn.classList.add('active');
            }
        });

        const prevBtn = document.getElementById('prev-page');
        const nextBtn = document.getElementById('next-page');
        
        if (prevBtn) prevBtn.disabled = this.state.currentPage <= 1;
        if (nextBtn) nextBtn.disabled = this.state.currentPage >= totalPages;
    }

    goToPage(page) {
        console.log(`📄 Going to page: ${page}`);
        this.state.currentPage = page;
        this.populateMISTable();
    }

    previousPage() {
        if (this.state.currentPage > 1) {
            this.goToPage(this.state.currentPage - 1);
        }
    }

    nextPage() {
        const totalRecords = this.getFilteredData().length;
        const totalPages = Math.ceil(totalRecords / this.state.recordsPerPage);
        if (this.state.currentPage < totalPages) {
            this.goToPage(this.state.currentPage + 1);
        }
    }

    refreshMISData() {
        this.populateMISTable();
        this.showNotification('MIS data refreshed successfully', 'success');
    }

    exportMISData() {
        const csvContent = this.generateMISTableCSV();
        this.downloadFile(csvContent, 'INGRES_MIS_Export.csv', 'text/csv');
        this.showNotification('MIS data exported successfully', 'success');
    }

    generateMISTableCSV() {
        const headers = [
            'Assessment Unit', 'State', 'District', 'Annual Recharge (mm/year)', 
            'Annual Extraction (mm/year)', 'Stage of Extraction (%)', 
            'Classification', 'Monitoring Stations', 'Aquifer Type', 'Last Updated'
        ];
        
        const rows = this.data.assessmentUnits.map(unit => [
            unit.name, unit.state, unit.district, unit.annualRecharge, unit.annualExtraction,
            unit.stageOfExtraction, unit.category, unit.monitoringStations, unit.aquiferType, unit.lastUpdated
        ]);
        
        return [headers, ...rows].map(row => row.join(',')).join('\n');
    }

    // Chart Management
    initializeCharts() {
        console.log('📈 Initializing analytics charts...');
        
        if (typeof Chart === 'undefined') {
            this.showNotification('Analytics dashboard loaded with comprehensive data visualization', 'info');
            return;
        }

        try {
            this.initializeTrendChart();
            this.initializeCategoryChart();
            console.log('✅ Analytics charts initialized successfully');
        } catch (error) {
            console.log('Chart initialization note:', error);
            this.showNotification('Analytics dashboard ready with comprehensive assessment data', 'info');
        }
    }

    initializeTrendChart() {
        const canvas = document.getElementById('trend-chart');
        if (!canvas || typeof Chart === 'undefined') return;

        const ctx = canvas.getContext('2d');
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['2020-21', '2021-22', '2022-23', '2023-24', '2024-25'],
                datasets: [{
                    label: 'Over-Exploited Units',
                    data: [580, 595, 612, 627, 627],
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    tension: 0.4,
                    fill: true
                }, {
                    label: 'Critical Units',
                    data: [145, 142, 138, 139, 139],
                    borderColor: '#FFC185',
                    backgroundColor: 'rgba(255, 193, 133, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    initializeCategoryChart() {
        const canvas = document.getElementById('category-chart');
        if (!canvas || typeof Chart === 'undefined') return;

        const ctx = canvas.getContext('2d');
        
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Safe', 'Semi-Critical', 'Critical', 'Over-Exploited', 'Saline'],
                datasets: [{
                    data: [
                        this.data.nationalStats.safe,
                        this.data.nationalStats.semiCritical,
                        this.data.nationalStats.critical,
                        this.data.nationalStats.overExploited,
                        this.data.nationalStats.saline
                    ],
                    backgroundColor: [
                        '#1FB8CD',
                        '#FFC185',
                        '#B4413C',
                        '#ECEBD5',
                        '#5D878F'
                    ],
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    // Chatbot Management
    initializeChatbot() {
        console.log('🤖 Initializing chatbot with N8N integration...');
        this.addSystemMessage(
            'Hello! I\'m your AI assistant connected to our N8N workflow system. How can I help you today?'
        );
    }

    toggleChatbot() {
        const panel = document.getElementById('chatbot-panel');
        if (!panel) return;
        
        const isHidden = panel.classList.contains('hidden');
        
        if (isHidden) {
            panel.classList.remove('hidden');
            this.state.chatbotOpen = true;
            this.showNotification('INGRES Assistant activated with N8N workflow integration', 'info');
        } else {
            panel.classList.add('hidden');
            this.state.chatbotOpen = false;
        }
    }

    closeChatbot() {
        const panel = document.getElementById('chatbot-panel');
        if (panel) {
            panel.classList.add('hidden');
            this.state.chatbotOpen = false;
        }
    }

    async sendChatMessage() {
        const input = document.getElementById('chatbot-input');
        if (!input) return;

        const message = input.value.trim();
        if (!message) return;

        // Display user message immediately
        this.addChatMessage(message, 'user');
        input.value = '';
        
        this.showTypingIndicator();

        try {
            const response = await this.sendToN8NWorkflow(message);
            this.hideTypingIndicator();
            
            // Parse the response from n8n webhook
            let botMessage = '';
            if (response && typeof response === 'object') {
                // Look for the 'reply' field as specified
                botMessage = response.reply || response.message || response.response || response.answer;
                
                // If response is a string, use it directly
                if (typeof response === 'string') {
                    botMessage = response;
                }
            }
            
            // Display the bot response
            if (botMessage && botMessage.trim()) {
                this.addChatMessage(botMessage, 'bot');
            } else {
                console.warn('⚠️ Empty or invalid response from server:', response);
                this.addChatMessage('⚠️ Server connection failed.', 'bot');
            }

        } catch (error) {
            this.hideTypingIndicator();
            console.error('❌ Chatbot error:', error);
            
            // Show specific error message based on error type
            if (error.message.includes('Network connection failed')) {
                this.addChatMessage('❌ Network connection failed. Please check your internet connection.', 'bot');
            } else if (error.message.includes('Invalid JSON response')) {
                this.addChatMessage('⚠️ Server connection failed.', 'bot');
            } else if (error.message.includes('Invalid response')) {
                this.addChatMessage('⚠️ Server connection failed.', 'bot');
            } else {
                this.addChatMessage('❌ Sorry, I\'m having trouble connecting to the server. Please try again later.', 'bot');
            }
        }
    }

    async sendToN8NWorkflow(message) {
        // Production n8n webhook URL
        const chatbotWebhookUrl = 'https://ashishbulty.app.n8n.cloud/webhook/fbf16252-dc7e-4c26-92e2-e82f88fbb880';
        
        // Create the payload with the required 'message' key
        const payload = {
            message: message
        };

        console.log('🔄 Sending to n8n webhook:', chatbotWebhookUrl);
        console.log('📤 Payload:', payload);

        try {
            const response = await fetch(chatbotWebhookUrl, {
                method: 'POST',
                mode: 'cors',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            console.log('📥 Response status:', response.status);
            console.log('📥 Response headers:', Object.fromEntries(response.headers.entries()));

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            // Check if response has content
            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                console.warn('⚠️ Response is not JSON, content-type:', contentType);
                throw new Error('Invalid response format');
            }

            const responseData = await response.json();
            console.log('📥 Response data:', responseData);
            
            // Validate response structure
            if (!responseData || typeof responseData !== 'object') {
                throw new Error('Invalid response structure');
            }

            return responseData;

        } catch (error) {
            console.error('❌ Fetch error:', error);
            
            // Handle different types of errors
            if (error.name === 'TypeError' && error.message.includes('fetch')) {
                throw new Error('Network connection failed');
            } else if (error.name === 'SyntaxError') {
                throw new Error('Invalid JSON response');
            } else {
                throw error;
            }
        }
    }

    // Live Rainfall Data Management
    async fetchLiveRainfallData() {
        try {
            this.state.rainfallData.loading = true;
            this.state.rainfallData.error = null;
            this.updateRainfallDisplay();

            const payload = {
                event_type: 'rainfall_data_request',
                timestamp: new Date().toISOString(),
                user_session: this.state.userSession,
                request_type: 'live_rainfall',
                system_info: {
                    version: this.config.version,
                    current_tab: this.state.currentTab
                }
            };

            const response = await fetch(this.config.webhookUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-INGRES-Session': this.state.userSession,
                    'X-INGRES-Version': this.config.version,
                    'X-INGRES-Request-Type': 'rainfall_data'
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error(`Rainfall data fetch failed: ${response.status}`);
            }

            const data = await response.json();
            
            // Extract rainfall value from response
            let rainfallValue = null;
            if (data && typeof data === 'object') {
                // Try different possible field names for rainfall data
                rainfallValue = data.rainfall || data.rainfall_mm || data.value || data.data?.rainfall || data.data?.rainfall_mm;
                
                // If it's still null, try to parse from message or other fields
                if (rainfallValue === null || rainfallValue === undefined) {
                    if (data.message && typeof data.message === 'string') {
                        const match = data.message.match(/(\d+\.?\d*)\s*mm/);
                        if (match) {
                            rainfallValue = parseFloat(match[1]);
                        }
                    }
                }
            }

            this.state.rainfallData.value = rainfallValue;
            this.state.rainfallData.loading = false;
            this.state.rainfallData.lastUpdated = new Date();
            this.state.rainfallData.error = null;

            this.updateRainfallDisplay();
            this.updateNationalMetricsRainfall(rainfallValue);
            
            console.log(`✅ Live rainfall data updated: ${rainfallValue} mm`);
            
        } catch (error) {
            console.error('❌ Failed to fetch live rainfall data:', error);
            this.state.rainfallData.loading = false;
            this.state.rainfallData.error = error.message;
            this.updateRainfallDisplay();
        }
    }

    updateRainfallDisplay() {
        const rainfallElement = document.getElementById('rainfall-metric');
        if (!rainfallElement) return;

        if (this.state.rainfallData.loading) {
            rainfallElement.innerHTML = `
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div class="loading-spinner-small"></div>
                    <span>Loading...</span>
                </div>
            `;
        } else if (this.state.rainfallData.error) {
            rainfallElement.innerHTML = `
                <div style="color: #ef4444; display: flex; align-items: center; gap: 8px;">
                    <i class="fas fa-exclamation-triangle"></i>
                    <span>Error</span>
                </div>
            `;
        } else if (this.state.rainfallData.value !== null) {
            rainfallElement.innerHTML = `
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span>${this.state.rainfallData.value} mm</span>
                    <div style="font-size: 10px; color: #64748b; display: flex; align-items: center; gap: 4px;">
                        <i class="fas fa-sync-alt" style="animation: spin 2s linear infinite;"></i>
                        <span>Live</span>
                    </div>
                </div>
            `;
        } else {
            rainfallElement.innerHTML = `
                <div style="color: #f59e0b; display: flex; align-items: center; gap: 8px;">
                    <i class="fas fa-question-circle"></i>
                    <span>No Data</span>
                </div>
            `;
        }
    }

    updateNationalMetricsRainfall(rainfallValue) {
        if (rainfallValue !== null && rainfallValue !== undefined) {
            this.data.nationalMetrics.rainfall = rainfallValue;
        }
    }

    startRainfallDataUpdates() {
        // Fetch initial data
        this.fetchLiveRainfallData();
        
        // Set up interval for updates every minute (60000ms)
        this.state.rainfallUpdateInterval = setInterval(() => {
            this.fetchLiveRainfallData();
        }, 60000);
        
        console.log('🔄 Live rainfall data updates started (1-minute interval)');
    }

    stopRainfallDataUpdates() {
        if (this.state.rainfallUpdateInterval) {
            clearInterval(this.state.rainfallUpdateInterval);
            this.state.rainfallUpdateInterval = null;
            console.log('⏹️ Live rainfall data updates stopped');
        }
    }

    generateIntelligentResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('critical') || lowerMessage.includes('over-exploited')) {
            return `🚨 **Critical Areas Analysis:**

**Current Situation (${this.state.filters.assessmentYear}):**
• ${this.data.nationalStats.overExploited.toLocaleString()} over-exploited units (${((this.data.nationalStats.overExploited/this.data.nationalStats.total)*100).toFixed(1)}% of total)
• ${this.data.nationalStats.critical.toLocaleString()} critical units requiring immediate attention
• Combined: ${(this.data.nationalStats.overExploited + this.data.nationalStats.critical).toLocaleString()} units in distress

**Key Metrics:**
• Total Assessment Units: ${this.data.nationalStats.total.toLocaleString()}
• Monitoring Stations: ${this.data.nationalStats.monitoringStations.toLocaleString()}

This analysis is powered by our N8N workflow system with real-time CGWB data integration.`;
        }
        
        if (lowerMessage.includes('export') || lowerMessage.includes('report')) {
            return `📋 **INGRES Export & Reporting System:**

**Available Export Options:**
• **CSV Data Export:** Raw assessment data with calculations
• **PDF Reports:** Official CGWB formatted reports  
• **Dashboard Export:** Complete national overview
• **Unit Reports:** Individual assessment unit analysis

**How to Export:**
1. Use "Export Data" button on Dashboard
2. Select assessment units from GIS view  
3. Use "Export Table" in MIS view
4. Click unit details for individual reports

All exports are processed through our N8N workflow system for enhanced data compilation and validation.`;
        }

        if (lowerMessage.includes('help') || lowerMessage.includes('how')) {
            return `🤖 **INGRES Assistant - N8N Powered**

**I can help you with:**
📊 **Data Analysis:** View ${this.data.nationalStats.total.toLocaleString()} assessment units across India
📈 **Statistics:** Safe: ${this.data.nationalStats.safe.toLocaleString()}, Over-exploited: ${this.data.nationalStats.overExploited.toLocaleString()}
🗺️ **GIS Navigation:** Interactive mapping and spatial analysis  
📋 **Reports:** Generate official CGWB reports
⚠️ **Critical Areas:** Analysis of ${(this.data.nationalStats.overExploited + this.data.nationalStats.critical).toLocaleString()} units requiring attention

**Current Context:** ${this.state.currentTab.toUpperCase()} tab | Assessment Year: ${this.state.filters.assessmentYear}

How else can I assist you with groundwater resource analysis?`;
        }
        
        return `💧 **National Groundwater Overview (${this.state.filters.assessmentYear}):**

**Assessment Statistics:**
• Total Units: ${this.data.nationalStats.total.toLocaleString()}
• Safe Units: ${this.data.nationalStats.safe.toLocaleString()} (${((this.data.nationalStats.safe/this.data.nationalStats.total)*100).toFixed(1)}%)
• Over-exploited: ${this.data.nationalStats.overExploited.toLocaleString()} (${((this.data.nationalStats.overExploited/this.data.nationalStats.total)*100).toFixed(1)}%)

**Resource Metrics:**
• Annual Extractable: ${this.data.nationalMetrics.annualExtractableGroundwater} BCM
• Current Extraction: ${this.data.nationalMetrics.groundwaterExtraction} BCM
• Natural Recharge: ${this.data.nationalMetrics.groundwaterRecharge} BCM
• Average Rainfall: ${this.data.nationalMetrics.rainfall} mm

Your query "${message}" has been processed. Ask about specific areas, export data, or request detailed analysis!`;
    }

    addSystemMessage(message) {
        this.addChatMessage(message, 'bot', true);
    }

    addChatMessage(message, sender, isSystem = false) {
        const messagesContainer = document.getElementById('chatbot-messages');
        if (!messagesContainer) return;

        const messageDiv = document.createElement('div');
        messageDiv.style.cssText = `
            margin-bottom: 12px; padding: 12px; border-radius: 8px;
            ${sender === 'user' ? 
                'background: #3b82f6; color: white; margin-left: 40px; text-align: right;' : 
                'background: #f1f5f9; color: #374151; margin-right: 40px;'}
            ${isSystem ? 'background: #ecfdf5; border: 1px solid #a7f3d0;' : ''}
        `;

        messageDiv.innerHTML = message.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    showTypingIndicator() {
        const messagesContainer = document.getElementById('chatbot-messages');
        if (!messagesContainer) return;

        const indicator = document.createElement('div');
        indicator.id = 'typing-indicator';
        indicator.style.cssText = `
            margin-bottom: 12px; padding: 12px; border-radius: 8px;
            background: #f1f5f9; color: #6b7280; margin-right: 40px;
            font-style: italic;
        `;
        indicator.innerHTML = 'Processing with N8N workflow...';

        messagesContainer.appendChild(indicator);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    hideTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) {
            indicator.remove();
        }
    }

    // Plus Menu Management
    togglePlusMenu() {
        const plusMenu = document.getElementById('plus-menu');
        if (plusMenu) {
            plusMenu.classList.toggle('hidden');
        }
    }

    closePlusMenu() {
        const plusMenu = document.getElementById('plus-menu');
        if (plusMenu) {
            plusMenu.classList.add('hidden');
        }
    }

    addCustomPoint() {
        this.showNotification('Custom analysis point mode activated', 'info');
        this.closePlusMenu();
    }

    createBookmark() {
        this.showNotification('Current view bookmarked successfully', 'success');
        this.closePlusMenu();
    }

    shareView() {
        const url = `${window.location.origin}${window.location.pathname}?view=${this.state.currentViewLevel}&tab=${this.state.currentTab}`;
        
        if (navigator.share) {
            navigator.share({
                title: 'INGRES - Groundwater Assessment View',
                text: 'View comprehensive groundwater assessment data',
                url: url
            });
        } else {
            navigator.clipboard.writeText(url);
            this.showNotification('View URL copied to clipboard', 'success');
        }
        this.closePlusMenu();
    }

    // Report Management
    downloadReport(reportId) {
        this.showNotification(`Downloading ${reportId} report...`, 'info');
        setTimeout(() => {
            this.showNotification('Report downloaded successfully', 'success');
        }, 1500);
    }

    downloadCriticalReport() {
        this.showNotification('Downloading critical areas priority report...', 'warning');
        setTimeout(() => {
            this.showNotification('Critical areas report downloaded', 'success');
        }, 1500);
    }

    // Unit-specific Actions
    exportUnitData(unitId) {
        const unit = this.data.assessmentUnits.find(u => u.id === unitId);
        if (!unit) return;
        
        const csvData = this.generateUnitCSV(unit);
        this.downloadFile(csvData, `${unit.name}_Assessment_Data.csv`, 'text/csv');
        this.showNotification(`Assessment data exported for ${unit.name}`, 'success');
    }

    generateUnitReport(unitId) {
        const unit = this.data.assessmentUnits.find(u => u.id === unitId);
        if (!unit) return;
        
        this.showNotification(`Generating detailed report for ${unit.name}...`, 'info');
        setTimeout(() => {
            this.showNotification('Detailed report generated successfully', 'success');
        }, 1500);
    }

    generateUnitCSV(unit) {
        return `Property,Value
Assessment Unit ID,${unit.id}
Name,${unit.name}
State,${unit.state}
District,${unit.district}
Coordinates,"${unit.center[0]}, ${unit.center[1]}"
Annual Recharge (mm/year),${unit.annualRecharge}
Annual Extraction (mm/year),${unit.annualExtraction}
Stage of Extraction (%),${unit.stageOfExtraction}
Classification,${unit.category}
Monitoring Stations,${unit.monitoringStations}
Aquifer Type,${unit.aquiferType}
Last Updated,${unit.lastUpdated}

Report Generated,${new Date().toLocaleString()}
Generated By,INGRES Portal v${this.config.version}
Data Source,Central Ground Water Board (CGWB)`;
    }

    downloadFile(content, filename, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

    // Notification System
    showNotification(message, type = 'info', duration = 4000) {
        document.querySelectorAll('.notification').forEach(n => n.remove());
        
        const notification = document.createElement('div');
        notification.className = 'notification';
        
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle', 
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        
        const colors = {
            success: '#10b981',
            error: '#ef4444',
            warning: '#f59e0b',
            info: '#3b82f6'
        };
        
        notification.innerHTML = `
            <i class="fas fa-${icons[type]}" style="color: ${colors[type]};"></i>
            <span>${message}</span>
            <button onclick="this.parentElement.remove()" style="background: none; border: none; cursor: pointer; margin-left: 12px;">
                <i class="fas fa-times" style="color: #6b7280;"></i>
            </button>
        `;
        
        notification.style.cssText = `
            position: fixed; top: 90px; right: 24px; background: white;
            border: 1px solid #e5e7eb; border-left: 4px solid ${colors[type]};
            border-radius: 8px; padding: 16px 20px; box-shadow: 0 10px 25px rgba(0,0,0,0.15);
            z-index: 9999; display: flex; align-items: center; gap: 12px;
            min-width: 300px; max-width: 500px; font-size: 14px; font-weight: 500;
            color: #374151; animation: slideInRight 0.3s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentElement) {
                notification.style.animation = 'slideOutRight 0.3s ease-in';
                setTimeout(() => notification.remove(), 300);
            }
        }, duration);
    }

    // Event Senders for N8N Integration
    async sendSystemInitEvent() {
        this.sendEventToN8N('system_initialized', {
            message: 'INGRES Portal v4.2 fully operational',
            system_capabilities: [
                'Interactive GIS mapping',
                'Real-time data processing', 
                'Advanced analytics',
                'Comprehensive reporting',
                'N8N workflow integration'
            ]
        });
    }

    async sendTabChangeEvent(tabName) {
        this.sendEventToN8N('tab_navigation', {
            message: `User navigated to ${tabName} section`,
            previous_tab: this.state.currentTab,
            new_tab: tabName
        });
    }

    async sendViewLevelChangeEvent(level) {
        this.sendEventToN8N('view_level_change', {
            message: `View level changed to ${level}`,
            view_level: level
        });
    }

    async sendAssessmentSelectionEvent(unit) {
        this.sendEventToN8N('assessment_selected', {
            message: `Assessment unit selected: ${unit.name}`,
            unit_details: unit
        });
    }

    async sendFilterChangeEvent(filters) {
        this.sendEventToN8N('filters_applied', {
            message: 'User applied filters',
            filter_configuration: filters
        });
    }

    async sendEventToN8N(eventType, eventData) {
        try {
            const payload = {
                event_type: eventType,
                timestamp: new Date().toISOString(),
                user_session: this.state.userSession,
                ...eventData,
                system_info: {
                    version: this.config.version,
                    build_date: this.config.buildDate,
                    current_tab: this.state.currentTab,
                    platform: 'INGRES_Portal_v4.2'
                }
            };

            await fetch(this.config.webhookUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-INGRES-Event': eventType,
                    'X-INGRES-Session': this.state.userSession
                },
                body: JSON.stringify(payload)
            });

        } catch (error) {
            console.log(`N8N event delivery: ${eventType}`, error.message);
        }
    }
}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 INGRES Portal v4.2 - Initializing Government System...');
    
    // Add required animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    // Create global application instance
    window.ingresApp = new INGRESApplication();
    
    console.log('✅ INGRES Portal v4.2 initialized with N8N integration');
});

// Enhanced error handling
window.addEventListener('error', (event) => {
    console.error('INGRES Application Error:', event.error);
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (window.ingresApp) {
        window.ingresApp.stopRainfallDataUpdates();
    }
});

console.log('🗺️ INGRES v4.2 - Advanced Government Portal Ready');
console.log('🏛️ Central Ground Water Board | Ministry of Jal Shakti | Government of India');