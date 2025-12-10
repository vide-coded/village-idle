# 🗺️ Village Idle - Feature Index & Implementation Map

## 📋 Feature List

| ID | Feature Name | Description | Priority |
|----|--------------|-------------|----------|
| **001** | **Core Architecture** | Project setup, React/Firebase config, routing, global state. | 🚨 Critical |
| **002** | **Grid System** | 16x16 grid logic, tile management, expansion mechanics. | 🚨 Critical |
| **003** | **Building System** | Construction, upgrades, removal, building types data. | 🚨 Critical |
| **004** | **Resource System** | Resource definitions, storage logic, production loop. | 🚨 Critical |
| **005** | **Villager Core** | Entity model, recruitment, stats (happiness, fatigue). | 🚨 Critical |
| **006** | **Scheduling System** | 35h/week logic, time tracking, weekend lockout. | 🔥 High |
| **007** | **Job Assignment** | Linking villagers to buildings, productivity calculation. | 🔥 High |
| **008** | **Research System** | Tech tree, unlocking buildings/bonuses. | 🟡 Medium |
| **009** | **User Interface** | Main HUD, navigation, menus, notifications. | 🟡 Medium |
| **010** | **Events & Seasons** | Seasonal modifiers, weekly event triggers. | 🟢 Low |
| **011** | **Social & Trade** | Trade routes, village discovery, relationship points. | 🟢 Low |
| **012** | **Local Ads Core** | Ad data model, display logic, merchant integration. | 🔵 Post-MVP |
| **013** | **Discount Cards** | Card generation, QR code crypto, validation logic. | 🔵 Post-MVP |
| **014** | **Merchant Dashboard** | Dedicated webapp for merchants (stats, profile). | 🔵 Post-MVP |
| **015** | **Monetization** | Cosmetic shop, battle pass structure. | 🔵 Post-MVP |

---

## 🔗 Dependency Graph

```mermaid
graph TD
    %% Core Layer
    F001[001 Core Arch] --> F002[002 Grid System]
    F001 --> F004[004 Resource System]
    F001 --> F005[005 Villager Core]

    %% Gameplay Layer
    F002 --> F003[003 Building System]
    F004 --> F003
    F003 --> F007[007 Job Assignment]
    F005 --> F007
    F005 --> F006[006 Scheduling System]
    F006 --> F007
    
    %% Progression Layer
    F004 --> F008[008 Research System]
    F003 --> F008
    
    %% UI Layer (Depends on everything)
    F007 --> F009[009 User Interface]
    F008 --> F009
    
    %% Advanced Features
    F009 --> F010[010 Events & Seasons]
    F009 --> F011[011 Social & Trade]
    
    %% Ads & Monetization System
    F003 --> F012[012 Local Ads Core]
    F012 --> F013[013 Discount Cards]
    F012 --> F014[014 Merchant Dashboard]
    F009 --> F015[015 Monetization]
```

---

## 🚀 Recommended Implementation Order

### Phase 1: Foundation (Weeks 1-2)
1.  **FEATURE_001_Core_Architecture**: Set up the repo and tech stack.
2.  **FEATURE_002_Grid_System**: Get the map rendering.
3.  **FEATURE_004_Resource_System**: Implement the economy backbone.

### Phase 2: Core Gameplay (Weeks 3-4)
4.  **FEATURE_003_Building_System**: Allow placing buildings.
5.  **FEATURE_005_Villager_Core**: Add characters.
6.  **FEATURE_006_Scheduling_System**: Implement the unique time mechanic.
7.  **FEATURE_007_Job_Assignment**: Connect villagers to buildings to start production.

### Phase 3: Progression & UI (Weeks 5-6)
8.  **FEATURE_009_User_Interface**: Polish the look and feel.
9.  **FEATURE_008_Research_System**: Add depth and goals.

### Phase 4: Social & Dynamic Content (Weeks 7-8)
10. **FEATURE_010_Events_Seasons**: Add variety.
11. **FEATURE_011_Social_Trade**: Add multiplayer interaction.

### Phase 5: Real-World Connection (Weeks 9+)
12. **FEATURE_012_Local_Ads_Core**: Integrate the ad system.
13. **FEATURE_013_Discount_Cards**: Implement the reward loop.
14. **FEATURE_014_Merchant_Dashboard**: Build the B2B side.
15. **FEATURE_015_Monetization**: Add shop and sustainability.
