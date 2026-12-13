import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const LANGUAGE_STORAGE_KEY = 'civicpulse_language';
const SUPPORTED_LANGUAGES = ['en', 'hi', 'pa'];

const translations = {
  hi: {
    'Home': 'होम',
    'How It Works': 'यह कैसे काम करता है',
    'Select language': 'भाषा चुनें',
    'Categories': 'श्रेणियाँ',
    'Contact & Support': 'संपर्क और सहायता',
    'Login': 'लॉग इन',
    'Sign up': 'खाता बनाएँ',
    'Dashboard': 'डैशबोर्ड',
    'Complaints': 'शिकायतें',
    'Assigned Issues': 'सौंपे गए मामले',
    'Notifications': 'सूचनाएँ',
    'Settings': 'सेटिंग्स',
    'Profile': 'प्रोफ़ाइल',
    'Report Issue': 'समस्या दर्ज करें',
    'My Complaints': 'मेरी शिकायतें',
    'Staff Profile': 'कर्मचारी प्रोफ़ाइल',
    'Sign In': 'साइन इन',
    'Home Dashboard': 'मुख्य डैशबोर्ड',
    'Citizen Services': 'नागरिक सेवाएँ',
    'Report Grievance': 'शिकायत दर्ज करें',
    'Grievance Tracking': 'शिकायत ट्रैकिंग',
    'Alert Center': 'अलर्ट केंद्र',
    'Account Preferences': 'खाता प्राथमिकताएँ',
    'Profile & Settings': 'प्रोफ़ाइल और सेटिंग्स',
    'Municipal Overview': 'नगरपालिका अवलोकन',
    'Central Registry': 'केंद्रीय रजिस्टर',
    'Complaints Directory': 'शिकायत सूची',
    'Platform Config': 'प्लेटफ़ॉर्म कॉन्फ़िगरेशन',
    'System Settings': 'सिस्टम सेटिंग्स',
    'CivicPulse Portal': 'सिविकपल्स पोर्टल',
    'Complaint Details': 'शिकायत का विवरण',
    'Toggle Navigation Menu': 'नेविगेशन मेनू खोलें',
    'Search complaints (Ctrl+K)': 'शिकायतें खोजें (Ctrl+K)',
    'View all': 'सभी देखें',
    'No notifications yet': 'अभी तक कोई सूचना नहीं',
    'unread': 'अपठित',
    'Log out': 'लॉग आउट',
    'Log Out': 'लॉग आउट',
    'Quick Demo Persona': 'त्वरित डेमो उपयोगकर्ता',
    'Citizen': 'नागरिक',
    'Admin': 'व्यवस्थापक',
    'Dept': 'विभाग',
    'Your City.': 'आपका शहर।',
    'Your Voice.': 'आपकी आवाज़।',
    'Your Civic Pulse.': 'आपकी नागरिक धड़कन।',
    'Municipal Network Online': 'नगरपालिका नेटवर्क सक्रिय',
    '5 Core Public Divisions Active': '5 मुख्य सार्वजनिक विभाग सक्रिय',
    'Report an Issue': 'समस्या दर्ज करें',
    'Track a Complaint': 'शिकायत ट्रैक करें',
    'Immutable Audit Trails': 'अपरिवर्तनीय ऑडिट रिकॉर्ड',
    '5 Civic Directorates': '5 नागरिक निदेशालय',
    'Civic Transparency Portal': 'नागरिक पारदर्शिता पोर्टल',
    'Track My Complaints': 'मेरी शिकायतें ट्रैक करें',
    'Issue Title': 'समस्या का शीर्षक',
    'Category': 'श्रेणी',
    'Sector': 'क्षेत्र',
    'Status': 'स्थिति',
    'SLA Target': 'SLA लक्ष्य',
    'Action': 'कार्रवाई',
    'Actions': 'कार्रवाइयाँ',
    'Complaint ID': 'शिकायत आईडी',
    'Date Filed': 'दर्ज करने की तारीख',
    'Title & Description': 'शीर्षक और विवरण',
    'Priority': 'प्राथमिकता',
    'Report New Issue': 'नई समस्या दर्ज करें',
    'All Statuses': 'सभी स्थितियाँ',
    'All Categories': 'सभी श्रेणियाँ',
    'All Priorities': 'सभी प्राथमिकताएँ',
    'Urgent': 'तत्काल',
    'High': 'उच्च',
    'Medium': 'मध्यम',
    'Low': 'कम',
    'Search by ID, keyword...': 'आईडी या कीवर्ड से खोजें...',
    'Complaint Submitted Successfully': 'शिकायत सफलतापूर्वक दर्ज हुई',
    'Report a Civic Issue': 'नागरिक समस्या दर्ज करें',
    'Required Fields *': 'आवश्यक फ़ील्ड *',
    'Complaint Title *': 'शिकायत का शीर्षक *',
    'Priority Assessment': 'प्राथमिकता आकलन',
    'Detailed Description *': 'विस्तृत विवरण *',
    'Street Address & Landmark *': 'सड़क का पता और पहचान-स्थल *',
    'Sector / Locality *': 'क्षेत्र / इलाका *',
    'Email Address': 'ईमेल पता',
    'Create an account': 'खाता बनाएँ',
    'Platform Navigation': 'प्लेटफ़ॉर्म नेविगेशन',
    'Home Portal': 'मुख्य पोर्टल',
    'Track Complaints': 'शिकायतें ट्रैक करें',
    'Municipal Coverage': 'नगरपालिका सेवाएँ',
    'Demo Disclaimer': 'डेमो अस्वीकरण',
    'CivicPulse Demo Sign-In': 'CivicPulse डेमो साइन-इन',
    'Select a verified municipal demo persona or enter demo credentials': 'नगरपालिका डेमो उपयोगकर्ता चुनें या डेमो लॉगिन विवरण दर्ज करें',
    'Instant Demo Persona Switcher': 'त्वरित डेमो उपयोगकर्ता चयन',
    'Or Sign In with Email': 'या ईमेल से साइन इन करें',
    'Demo Mode Active': 'डेमो मोड सक्रिय',
    'Demo Password': 'डेमो पासवर्ड',
    'Any non-empty password': 'कोई भी खाली न रहने वाला पासवर्ड'
    ,'Submitted': 'दर्ज की गई'
    ,'Under Review': 'समीक्षाधीन'
    ,'In Progress': 'प्रगति पर'
    ,'Resolved': 'समाधान हो गया'
    ,'Rejected': 'अस्वीकृत'
    ,'Unknown': 'अज्ञात'
    ,'No Records Found': 'कोई रिकॉर्ड नहीं मिला'
    ,'There are no items to display at this time.': 'इस समय दिखाने के लिए कोई आइटम नहीं है।'
    ,'Showing': 'दिखाए जा रहे हैं'
    ,'to': 'से'
    ,'of': 'में से'
    ,'entries': 'प्रविष्टियाँ'
    ,'Previous': 'पिछला'
    ,'Next': 'अगला'
    ,'Email': 'ईमेल'
    ,'Password': 'पासवर्ड'
    ,'Loading': 'लोड हो रहा है'
    ,'Search': 'खोजें'
    ,'Cancel': 'रद्द करें'
    ,'Save': 'सहेजें'
    ,'Submit': 'जमा करें'
    ,'Back': 'वापस'
    ,'Close': 'बंद करें'
    ,'Delete': 'हटाएँ'
    ,'Edit': 'संपादित करें'
    ,'View Details': 'विवरण देखें'
    ,'Submitted Successfully': 'सफलतापूर्वक जमा हुआ'
    ,'Public Works & Roads': 'लोक निर्माण और सड़कें'
    ,'Sanitation & Solid Waste': 'स्वच्छता और ठोस कचरा'
    ,'Electrical & Street Lighting': 'विद्युत और स्ट्रीट लाइट'
    ,'Water Supply & Pressure': 'जल आपूर्ति और दबाव'
    ,'Drainage & Stormwater': 'जल निकासी और वर्षा जल'
    ,'Total Reported': 'कुल दर्ज शिकायतें'
    ,'Active Field Crews': 'सक्रिय फील्ड टीमें'
    ,'Resolved Proofs': 'समाधान के प्रमाण'
    ,'Total Grievances': 'कुल शिकायतें'
    ,'Awaiting Triage': 'जाँच की प्रतीक्षा'
    ,'Overdue SLAs': 'समय-सीमा से अधिक'
    ,'Total Assigned': 'कुल सौंपे गए'
    ,'Awaiting Dispatch': 'भेजे जाने की प्रतीक्षा'
    ,'In-Field Work': 'मैदान में काम'
    ,'Verified Resolved': 'समाधान सत्यापित'
    ,'Complaint status': 'शिकायत की स्थिति'
    ,'Previous page': 'पिछला पृष्ठ'
    ,'Next page': 'अगला पृष्ठ'
    ,'Centralized municipal complaint tracking and citizen grievance resolution framework designed for civic transparency and operational accountability.': 'नागरिक पारदर्शिता और जवाबदेही के लिए केंद्रीकृत नगरपालिका शिकायत ट्रैकिंग और समाधान प्रणाली।'
    ,'CivicPulse is an architectural frontend demonstration running exclusively in the browser using': 'CivicPulse केवल ब्राउज़र में चलने वाला फ्रंटएंड डेमो है, जो'
    ,'. It does not connect to live government databases, emergency lines, or actual municipal field dispatches.': ' का उपयोग करता है। यह सरकारी डेटाबेस, आपातकालीन सेवाओं या वास्तविक नगरपालिका टीमों से नहीं जुड़ता।'
    ,'CivicPulse Municipal Portal. Demo Edition.': 'CivicPulse नगरपालिका पोर्टल। डेमो संस्करण।'
    ,'Designed with slate enterprise aesthetic': 'स्लेट एंटरप्राइज़ शैली में डिज़ाइन किया गया'
    ,'Fully client-side React 19 architecture': 'पूरी तरह क्लाइंट-साइड React 19 संरचना'
    ,'A centralized, high-transparency municipal grievance platform connecting citizens directly with field operations. Track verified resolution audits with real-time updates.': 'एक पारदर्शी नगरपालिका शिकायत मंच जो नागरिकों को सीधे मैदानी टीमों से जोड़ता है। सत्यापित समाधान और रीयल-टाइम अपडेट देखें।'
    ,'Active Ticket': 'सक्रिय टिकट'
    ,'Live Operations Dispatch': 'लाइव संचालन तैनाती'
    ,'Crew On-Site': 'टीम स्थल पर'
    ,'Triage': 'जाँच'
    ,'Target SLA: 5 Days Turnaround': 'लक्ष्य SLA: 5 दिनों में समाधान'
    ,'Inspect Live Dossier': 'वर्तमान रिकॉर्ड देखें'
    ,'Citizen User': 'नागरिक उपयोगकर्ता'
    ,'Report & track grievances': 'शिकायत दर्ज करें और ट्रैक करें'
    ,'Municipal Administrator': 'नगरपालिका प्रशासक'
    ,'City-wide complaint triage and assignment': 'शहर-व्यापी शिकायत जाँच और आवंटन'
    ,'Public Works department workload': 'लोक निर्माण विभाग का कार्यभार'
    ,'Sign In to Portal': 'पोर्टल में साइन इन करें'
    ,'New to CivicPulse?': 'CivicPulse पर नए हैं?'
    ,'Security & Architecture Notice': 'सुरक्षा और संरचना सूचना'
    ,'Client-side role checks and local storage sessions are implemented strictly for front-end interface simulation. Because no backend server or cryptographic JWT authentication exists in this demo, credentials and permissions are simulated in browser memory.': 'क्लाइंट-साइड भूमिका जाँच और लोकल स्टोरेज सत्र केवल फ्रंटएंड डेमो के लिए हैं। इस डेमो में बैकएंड या JWT प्रमाणीकरण नहीं है, इसलिए लॉगिन और अनुमतियाँ ब्राउज़र में अनुकरण की जाती हैं।'
    ,'Create your citizen account': 'अपना नागरिक खाता बनाएँ'
    ,'Join CivicPulse to report issues and track city responses.': 'समस्याएँ दर्ज करने और शहर की कार्रवाई ट्रैक करने के लिए CivicPulse से जुड़ें।'
    ,'Full name': 'पूरा नाम'
    ,'Email address': 'ईमेल पता'
    ,'Phone number': 'फ़ोन नंबर'
    ,'Confirm password': 'पासवर्ड की पुष्टि करें'
    ,'Create account': 'खाता बनाएँ'
    ,'Demo mode: your profile is saved in this browser. Passwords are not stored; use a backend before collecting real credentials.': 'डेमो मोड: आपकी प्रोफ़ाइल इस ब्राउज़र में सहेजी जाती है। पासवर्ड सहेजे नहीं जाते; वास्तविक जानकारी लेने से पहले बैकएंड जोड़ें।'
    ,'Already have an account?': 'क्या आपका खाता पहले से है?'
    ,'Please enter your email address.': 'कृपया अपना ईमेल पता दर्ज करें।'
    ,'Please enter a valid email address.': 'कृपया मान्य ईमेल पता दर्ज करें।'
    ,'Authentication failed.': 'प्रमाणीकरण विफल हुआ।'
    ,'e.g., citizen@civicpulse.org': 'उदाहरण: citizen@civicpulse.org'
    ,'Choose a password with at least 8 characters.': 'कम से कम 8 अक्षरों वाला पासवर्ड चुनें।'
    ,'The passwords do not match.': 'पासवर्ड मेल नहीं खाते।'
    ,'How CivicPulse Resolves City Issues': 'CivicPulse शहर की समस्याओं का समाधान कैसे करता है'
    ,'Track Progress Transparently': 'प्रगति को पारदर्शी रूप से ट्रैक करें'
    ,'Review Verified Resolution': 'सत्यापित समाधान की समीक्षा करें'
    ,'Problem Categories & Routing': 'समस्या श्रेणियाँ और विभाग आवंटन'
    ,'recorded cases': 'दर्ज मामले'
    ,'Road Damage & Potholes': 'सड़क क्षति और गड्ढे'
    ,'Garbage & Sanitation': 'कचरा और स्वच्छता'
    ,'Streetlight Failures': 'स्ट्रीट लाइट खराबी'
    ,'Water Leakage': 'पानी का रिसाव'
    ,'Sewage & Drainage': 'सीवेज और जल निकासी'
    ,'Public Infrastructure': 'सार्वजनिक बुनियादी ढाँचा'
    ,'Public Works': 'लोक निर्माण विभाग'
    ,'Sanitation': 'स्वच्छता विभाग'
    ,'Electrical Department': 'विद्युत विभाग'
    ,'Water Supply': 'जल आपूर्ति विभाग'
    ,'Drainage Department': 'जल निकासी विभाग'
    ,'Crater holes, road subsidence, surface erosion, and asphalt disintegration.': 'सड़क के गहरे गड्ढे, धँसाव, सतह का कटाव और डामर का टूटना।'
    ,'Overflowing community bins, illegal dumpsites, and street sweeping requirements.': 'सामुदायिक कूड़ेदानों का भरना, अवैध कचरा स्थल और सड़कों की सफ़ाई।'
    ,'Out-of-order lamp arrays, damaged poles, exposed wires, and dark public corridors.': 'खराब स्ट्रीट लाइटें, क्षतिग्रस्त खंभे, खुले तार और अँधेरे सार्वजनिक रास्ते।'
    ,'Burst supply mains, low pressure valves, continuous seepage, and pipeline breaks.': 'मुख्य जल पाइपलाइन फटना, कम दबाव वाले वाल्व, लगातार रिसाव और पाइपलाइन टूटना।'
    ,'Blocked culverts, overflowing manholes, stormwater flooding, and collapsed grills.': 'बंद पुलिया, उफनते मैनहोल, बारिश के पानी से जलभराव और टूटी जालियाँ।'
    ,'Damaged bus stops, broken park fencing, damaged signage, and sidewalk hazards.': 'क्षतिग्रस्त बस स्टॉप, पार्क की टूटी बाड़, खराब संकेतक और फुटपाथ के खतरे।'
    ,'Auto-assigned to': 'स्वतः आवंटित विभाग'
    ,'Location & Address': 'स्थान और पता'
    ,'e.g., Deep pothole near sector marketplace entrance': 'उदाहरण: सेक्टर बाज़ार के पास सड़क में गहरा गड्ढा'
    ,'Describe the problem, visible hazards, approximate dimensions, and how long the issue has persisted...': 'समस्या, दिखाई देने वाले खतरे, अनुमानित आकार और समस्या कब से है, इसका विवरण दें...'
    ,'e.g., Crossroad 4, in front of Community Hall Gate 1': 'उदाहरण: क्रॉसरोड 4, कम्युनिटी हॉल गेट 1 के सामने'
    ,'Complaint title is required.': 'शिकायत का शीर्षक आवश्यक है।'
    ,'Title must be at least 5 characters.': 'शीर्षक में कम से कम 5 अक्षर होने चाहिए।'
    ,'Title cannot exceed 100 characters.': 'शीर्षक 100 अक्षरों से अधिक नहीं हो सकता।'
    ,'Detailed description is required.': 'विस्तृत विवरण आवश्यक है।'
    ,'Please provide more details (at least 15 characters).': 'कृपया अधिक जानकारी दें (कम से कम 15 अक्षर)।'
    ,'Description cannot exceed 1000 characters.': 'विवरण 1000 अक्षरों से अधिक नहीं हो सकता।'
    ,'Street address or landmark is required.': 'सड़क का पता या पहचान-स्थल आवश्यक है।'
    ,'Address must be at least 5 characters.': 'पते में कम से कम 5 अक्षर होने चाहिए।'
    ,'Go to Dashboard': 'डैशबोर्ड पर जाएँ'
    ,'Primary overview and metrics': 'मुख्य अवलोकन और आँकड़े'
    ,'Open City Issue Map & Heatmap': 'शहर का समस्या मानचित्र और हीटमैप खोलें'
    ,'Schematic map with geo-located complaint pins': 'स्थान-आधारित शिकायत चिह्नों वाला मानचित्र'
    ,'Open Public Issue Board': 'सार्वजनिक समस्या बोर्ड खोलें'
    ,'Community-wide transparent grievances with upvoting': 'समुदाय की पारदर्शी शिकायतें और समर्थन वोट'
    ,'Report New Civic Grievance': 'नई नागरिक शिकायत दर्ज करें'
    ,'Citizen complaint submission workflow': 'नागरिक शिकायत दर्ज करने की प्रक्रिया'
    ,'Open Notification Center': 'सूचना केंद्र खोलें'
    ,'System alerts and status updates': 'सिस्टम अलर्ट और स्थिति अपडेट'
    ,'Type a complaint ID, sector name, action, or route...': 'शिकायत आईडी, क्षेत्र, कार्रवाई या मार्ग लिखें...'
    ,'No matching complaints or actions found for': 'इसके लिए कोई मिलती-जुलती शिकायत या कार्रवाई नहीं मिली'
    ,'to navigate': 'नेविगेट करने के लिए'
    ,'to select': 'चुनने के लिए'
    ,'to exit': 'बाहर निकलने के लिए'
    ,'CivicPulse Quick Command': 'CivicPulse त्वरित कमांड'
    ,'Cumulative Inflow': 'कुल शिकायतें'
    ,'Grievances recorded in local state': 'स्थानीय स्थिति में दर्ज शिकायतें'
    ,'Active Operations': 'सक्रिय संचालन'
    ,'Crews currently deployed on-site': 'वर्तमान में स्थल पर तैनात टीमें'
    ,'Verified Resolutions': 'सत्यापित समाधान'
    ,'Documented municipal closures': 'दर्ज नगरपालिका समाधान'
    ,'Resolution Index': 'समाधान सूचकांक'
    ,'Turnaround efficiency benchmark': 'समाधान दक्षता का मानक'
    ,'Operational Workflow': 'कार्यप्रणाली'
    ,'A 3-step lifecycle ensuring every grievance receives verifiable municipal attention.': 'तीन चरणों की प्रक्रिया यह सुनिश्चित करती है कि हर शिकायत पर नगरपालिका की सत्यापन योग्य कार्रवाई हो।'
    ,'Submit infrastructure or sanitation breakdowns with location, sector classification, severity tier, and photo evidence. Receive an instant traceable ID.': 'स्थान, क्षेत्र, गंभीरता और फोटो प्रमाण के साथ बुनियादी ढाँचे या स्वच्छता की समस्या दर्ज करें। तुरंत ट्रैक करने योग्य आईडी पाएँ।'
    ,'Follow chronological audit notes as municipal officers verify reports, assign departmental crews, and deploy supervisors on-site.': 'नगरपालिका अधिकारियों द्वारा रिपोर्ट सत्यापित करने, विभागीय टीम सौंपने और पर्यवेक्षक भेजने की क्रमवार ऑडिट जानकारी देखें।'
    ,'Inspect mandatory documented resolution notes upon completion. Simulated in-app notifications notify citizens the moment work concludes.': 'काम पूरा होने पर दर्ज किए गए अनिवार्य समाधान नोट देखें। काम पूरा होते ही ऐप की सूचनाएँ नागरिकों को बताती हैं।'
    ,'Standardized classification routes reports automatically to the appropriate municipal engineering branch.': 'मानकीकृत वर्गीकरण रिपोर्ट को अपने-आप संबंधित नगरपालिका विभाग तक पहुँचाता है।'
    ,'Open Governance Standards': 'खुले शासन मानक'
    ,'Accountability Through Immutable Audit Logs': 'अपरिवर्तनीय ऑडिट लॉग से जवाबदेही'
    ,'Every status progression, departmental handover, and resolution documentation is immutably timestamped and recorded. Citizens and municipal directors share complete visibility without hidden queues.': 'स्थिति में हर बदलाव, विभागीय हस्तांतरण और समाधान का दस्तावेज़ अपरिवर्तनीय समय-मुद्रा के साथ दर्ज होता है। नागरिकों और नगरपालिका अधिकारियों को बिना छिपी कतारों के पूरी जानकारी मिलती है।'
    ,'Submit First Grievance': 'पहली शिकायत दर्ज करें'
    ,'Read Policy FAQs': 'नीति संबंधी अक्सर पूछे जाने वाले प्रश्न पढ़ें'
    ,'Sample Audit Trail': 'ऑडिट रिकॉर्ड का उदाहरण'
    ,'Resolved & Closed': 'समाधान हुआ और बंद'
    ,'Compactor deployed; area sanitized': 'कचरा संपीड़क भेजा गया; क्षेत्र साफ़ किया गया'
    ,'Supervisor': 'पर्यवेक्षक'
    ,'In Progress & Field Dispatch': 'काम जारी है और टीम भेजी गई'
    ,'Asphalt patch crew dispatched under': 'डामर मरम्मत टीम को भेजा गया, प्रभारी'
    ,'Under Review & Assigned': 'समीक्षाधीन और आवंटित'
    ,'Classified and routed to Public Works': 'वर्गीकृत कर लोक निर्माण विभाग को भेजा गया'
  },
  pa: {
    'Home': 'ਮੁੱਖ ਪੰਨਾ',
    'How It Works': 'ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ',
    'Select language': 'ਭਾਸ਼ਾ ਚੁਣੋ',
    'Categories': 'ਸ਼੍ਰੇਣੀਆਂ',
    'Contact & Support': 'ਸੰਪਰਕ ਅਤੇ ਸਹਾਇਤਾ',
    'Login': 'ਲਾਗ ਇਨ',
    'Sign up': 'ਖਾਤਾ ਬਣਾਓ',
    'Dashboard': 'ਡੈਸ਼ਬੋਰਡ',
    'Complaints': 'ਸ਼ਿਕਾਇਤਾਂ',
    'Assigned Issues': 'ਸੌਂਪੇ ਮਸਲੇ',
    'Notifications': 'ਸੂਚਨਾਵਾਂ',
    'Settings': 'ਸੈਟਿੰਗਾਂ',
    'Profile': 'ਪ੍ਰੋਫ਼ਾਈਲ',
    'Report Issue': 'ਮਸਲਾ ਦਰਜ ਕਰੋ',
    'My Complaints': 'ਮੇਰੀਆਂ ਸ਼ਿਕਾਇਤਾਂ',
    'Staff Profile': 'ਸਟਾਫ਼ ਪ੍ਰੋਫ਼ਾਈਲ',
    'Sign In': 'ਸਾਈਨ ਇਨ',
    'Home Dashboard': 'ਮੁੱਖ ਡੈਸ਼ਬੋਰਡ',
    'Citizen Services': 'ਨਾਗਰਿਕ ਸੇਵਾਵਾਂ',
    'Report Grievance': 'ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ',
    'Grievance Tracking': 'ਸ਼ਿਕਾਇਤ ਟ੍ਰੈਕਿੰਗ',
    'Alert Center': 'ਸੂਚਨਾ ਕੇਂਦਰ',
    'Account Preferences': 'ਖਾਤਾ ਤਰਜੀਹਾਂ',
    'Profile & Settings': 'ਪ੍ਰੋਫ਼ਾਈਲ ਅਤੇ ਸੈਟਿੰਗਾਂ',
    'Municipal Overview': 'ਨਗਰਪਾਲਿਕਾ ਸੰਖੇਪ',
    'Central Registry': 'ਕੇਂਦਰੀ ਰਜਿਸਟਰੀ',
    'Complaints Directory': 'ਸ਼ਿਕਾਇਤਾਂ ਦੀ ਸੂਚੀ',
    'Platform Config': 'ਪਲੇਟਫਾਰਮ ਸੰਰਚਨਾ',
    'System Settings': 'ਸਿਸਟਮ ਸੈਟਿੰਗਾਂ',
    'CivicPulse Portal': 'ਸਿਵਿਕਪਲਸ ਪੋਰਟਲ',
    'Complaint Details': 'ਸ਼ਿਕਾਇਤ ਦਾ ਵੇਰਵਾ',
    'Toggle Navigation Menu': 'ਨੇਵੀਗੇਸ਼ਨ ਮੀਨੂ ਖੋਲ੍ਹੋ',
    'Search complaints (Ctrl+K)': 'ਸ਼ਿਕਾਇਤਾਂ ਖੋਜੋ (Ctrl+K)',
    'View all': 'ਸਭ ਵੇਖੋ',
    'No notifications yet': 'ਹਾਲੇ ਕੋਈ ਸੂਚਨਾ ਨਹੀਂ',
    'unread': 'ਨਾ-ਪੜ੍ਹੀਆਂ',
    'Log out': 'ਲਾਗ ਆਉਟ',
    'Log Out': 'ਲਾਗ ਆਉਟ',
    'Quick Demo Persona': 'ਤੁਰੰਤ ਡੈਮੋ ਵਰਤੋਂਕਾਰ',
    'Citizen': 'ਨਾਗਰਿਕ',
    'Admin': 'ਪ੍ਰਸ਼ਾਸਕ',
    'Dept': 'ਵਿਭਾਗ',
    'Your City.': 'ਤੁਹਾਡਾ ਸ਼ਹਿਰ।',
    'Your Voice.': 'ਤੁਹਾਡੀ ਆਵਾਜ਼।',
    'Your Civic Pulse.': 'ਤੁਹਾਡੀ ਨਾਗਰਿਕ ਧੜਕਣ।',
    'Municipal Network Online': 'ਨਗਰਪਾਲਿਕਾ ਨੈੱਟਵਰਕ ਚਾਲੂ',
    '5 Core Public Divisions Active': '5 ਮੁੱਖ ਜਨਤਕ ਵਿਭਾਗ ਸਰਗਰਮ',
    'Report an Issue': 'ਮਸਲਾ ਦਰਜ ਕਰੋ',
    'Track a Complaint': 'ਸ਼ਿਕਾਇਤ ਟ੍ਰੈਕ ਕਰੋ',
    'Immutable Audit Trails': 'ਨਾ-ਬਦਲੇ ਜਾ ਸਕਣ ਵਾਲੇ ਆਡਿਟ ਰਿਕਾਰਡ',
    '5 Civic Directorates': '5 ਨਾਗਰਿਕ ਡਾਇਰੈਕਟੋਰੇਟ',
    'Civic Transparency Portal': 'ਨਾਗਰਿਕ ਪਾਰਦਰਸ਼ਤਾ ਪੋਰਟਲ',
    'Track My Complaints': 'ਮੇਰੀਆਂ ਸ਼ਿਕਾਇਤਾਂ ਟ੍ਰੈਕ ਕਰੋ',
    'Issue Title': 'ਮਸਲੇ ਦਾ ਸਿਰਲੇਖ',
    'Category': 'ਸ਼੍ਰੇਣੀ',
    'Sector': 'ਖੇਤਰ',
    'Status': 'ਸਥਿਤੀ',
    'SLA Target': 'SLA ਟੀਚਾ',
    'Action': 'ਕਾਰਵਾਈ',
    'Actions': 'ਕਾਰਵਾਈਆਂ',
    'Complaint ID': 'ਸ਼ਿਕਾਇਤ ਆਈਡੀ',
    'Date Filed': 'ਦਰਜ ਕਰਨ ਦੀ ਮਿਤੀ',
    'Title & Description': 'ਸਿਰਲੇਖ ਅਤੇ ਵੇਰਵਾ',
    'Priority': 'ਤਰਜੀਹ',
    'Report New Issue': 'ਨਵਾਂ ਮਸਲਾ ਦਰਜ ਕਰੋ',
    'All Statuses': 'ਸਾਰੀਆਂ ਸਥਿਤੀਆਂ',
    'All Categories': 'ਸਾਰੀਆਂ ਸ਼੍ਰੇਣੀਆਂ',
    'All Priorities': 'ਸਾਰੀਆਂ ਤਰਜੀਹਾਂ',
    'Urgent': 'ਤੁਰੰਤ',
    'High': 'ਉੱਚ',
    'Medium': 'ਦਰਮਿਆਨਾ',
    'Low': 'ਘੱਟ',
    'Search by ID, keyword...': 'ਆਈਡੀ ਜਾਂ ਕੀਵਰਡ ਨਾਲ ਖੋਜੋ...',
    'Complaint Submitted Successfully': 'ਸ਼ਿਕਾਇਤ ਸਫਲਤਾਪੂਰਵਕ ਦਰਜ ਹੋ ਗਈ',
    'Report a Civic Issue': 'ਨਾਗਰਿਕ ਮਸਲਾ ਦਰਜ ਕਰੋ',
    'Required Fields *': 'ਲੋੜੀਂਦੇ ਖੇਤਰ *',
    'Complaint Title *': 'ਸ਼ਿਕਾਇਤ ਦਾ ਸਿਰਲੇਖ *',
    'Priority Assessment': 'ਤਰਜੀਹ ਮੁਲਾਂਕਣ',
    'Detailed Description *': 'ਵਿਸਤ੍ਰਿਤ ਵੇਰਵਾ *',
    'Street Address & Landmark *': 'ਗਲੀ ਦਾ ਪਤਾ ਅਤੇ ਨਿਸ਼ਾਨੀ *',
    'Sector / Locality *': 'ਖੇਤਰ / ਇਲਾਕਾ *',
    'Email Address': 'ਈਮੇਲ ਪਤਾ',
    'Create an account': 'ਖਾਤਾ ਬਣਾਓ',
    'Platform Navigation': 'ਪਲੇਟਫਾਰਮ ਨੇਵੀਗੇਸ਼ਨ',
    'Home Portal': 'ਮੁੱਖ ਪੋਰਟਲ',
    'Track Complaints': 'ਸ਼ਿਕਾਇਤਾਂ ਟ੍ਰੈਕ ਕਰੋ',
    'Municipal Coverage': 'ਨਗਰਪਾਲਿਕਾ ਸੇਵਾਵਾਂ',
    'Demo Disclaimer': 'ਡੈਮੋ ਬਾਰੇ ਸੂਚਨਾ',
    'CivicPulse Demo Sign-In': 'CivicPulse ਡੈਮੋ ਸਾਈਨ-ਇਨ',
    'Select a verified municipal demo persona or enter demo credentials': 'ਨਗਰਪਾਲਿਕਾ ਡੈਮੋ ਵਰਤੋਂਕਾਰ ਚੁਣੋ ਜਾਂ ਡੈਮੋ ਲਾਗਇਨ ਵੇਰਵੇ ਭਰੋ',
    'Instant Demo Persona Switcher': 'ਤੁਰੰਤ ਡੈਮੋ ਵਰਤੋਂਕਾਰ ਚੋਣ',
    'Or Sign In with Email': 'ਜਾਂ ਈਮੇਲ ਨਾਲ ਸਾਈਨ ਇਨ ਕਰੋ',
    'Demo Mode Active': 'ਡੈਮੋ ਮੋਡ ਚਾਲੂ',
    'Demo Password': 'ਡੈਮੋ ਪਾਸਵਰਡ',
    'Any non-empty password': 'ਕੋਈ ਵੀ ਗੈਰ-ਖਾਲੀ ਪਾਸਵਰਡ'
    ,'Submitted': 'ਦਰਜ ਕੀਤੀ'
    ,'Under Review': 'ਸਮੀਖਿਆ ਅਧੀਨ'
    ,'In Progress': 'ਜਾਰੀ ਹੈ'
    ,'Resolved': 'ਹੱਲ ਹੋ ਗਿਆ'
    ,'Rejected': 'ਰੱਦ ਕੀਤੀ'
    ,'Unknown': 'ਅਣਜਾਣ'
    ,'No Records Found': 'ਕੋਈ ਰਿਕਾਰਡ ਨਹੀਂ ਮਿਲਿਆ'
    ,'There are no items to display at this time.': 'ਇਸ ਸਮੇਂ ਵਿਖਾਉਣ ਲਈ ਕੋਈ ਆਈਟਮ ਨਹੀਂ ਹੈ।'
    ,'Showing': 'ਵਿਖਾਏ ਜਾ ਰਹੇ ਹਨ'
    ,'to': 'ਤੋਂ'
    ,'of': 'ਵਿੱਚੋਂ'
    ,'entries': 'ਦਾਖਲੇ'
    ,'Previous': 'ਪਿਛਲਾ'
    ,'Next': 'ਅਗਲਾ'
    ,'Email': 'ਈਮੇਲ'
    ,'Password': 'ਪਾਸਵਰਡ'
    ,'Loading': 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ'
    ,'Search': 'ਖੋਜੋ'
    ,'Cancel': 'ਰੱਦ ਕਰੋ'
    ,'Save': 'ਸੰਭਾਲੋ'
    ,'Submit': 'ਜਮ੍ਹਾਂ ਕਰੋ'
    ,'Back': 'ਵਾਪਸ'
    ,'Close': 'ਬੰਦ ਕਰੋ'
    ,'Delete': 'ਮਿਟਾਓ'
    ,'Edit': 'ਸੋਧੋ'
    ,'View Details': 'ਵੇਰਵੇ ਵੇਖੋ'
    ,'Submitted Successfully': 'ਸਫਲਤਾਪੂਰਵਕ ਜਮ੍ਹਾਂ ਹੋਈ'
    ,'Public Works & Roads': 'ਲੋਕ ਨਿਰਮਾਣ ਅਤੇ ਸੜਕਾਂ'
    ,'Sanitation & Solid Waste': 'ਸਫ਼ਾਈ ਅਤੇ ਠੋਸ ਕੂੜਾ'
    ,'Electrical & Street Lighting': 'ਬਿਜਲੀ ਅਤੇ ਸਟ੍ਰੀਟ ਲਾਈਟਾਂ'
    ,'Water Supply & Pressure': 'ਪਾਣੀ ਦੀ ਸਪਲਾਈ ਅਤੇ ਦਬਾਅ'
    ,'Drainage & Stormwater': 'ਨਿਕਾਸੀ ਅਤੇ ਮੀਂਹ ਦਾ ਪਾਣੀ'
    ,'Total Reported': 'ਕੁੱਲ ਦਰਜ ਸ਼ਿਕਾਇਤਾਂ'
    ,'Active Field Crews': 'ਸਰਗਰਮ ਮੈਦਾਨੀ ਟੀਮਾਂ'
    ,'Resolved Proofs': 'ਹੱਲ ਦੇ ਸਬੂਤ'
    ,'Total Grievances': 'ਕੁੱਲ ਸ਼ਿਕਾਇਤਾਂ'
    ,'Awaiting Triage': 'ਜਾਂਚ ਦੀ ਉਡੀਕ'
    ,'Overdue SLAs': 'ਮਿਆਦ ਤੋਂ ਵੱਧ'
    ,'Total Assigned': 'ਕੁੱਲ ਸੌਂਪੇ ਗਏ'
    ,'Awaiting Dispatch': 'ਭੇਜਣ ਦੀ ਉਡੀਕ'
    ,'In-Field Work': 'ਮੈਦਾਨੀ ਕੰਮ'
    ,'Verified Resolved': 'ਹੱਲ ਦੀ ਪੁਸ਼ਟੀ'
    ,'Complaint status': 'ਸ਼ਿਕਾਇਤ ਦੀ ਸਥਿਤੀ'
    ,'Previous page': 'ਪਿਛਲਾ ਪੰਨਾ'
    ,'Next page': 'ਅਗਲਾ ਪੰਨਾ'
    ,'Centralized municipal complaint tracking and citizen grievance resolution framework designed for civic transparency and operational accountability.': 'ਨਾਗਰਿਕ ਪਾਰਦਰਸ਼ਤਾ ਅਤੇ ਜਵਾਬਦੇਹੀ ਲਈ ਕੇਂਦਰੀਕ੍ਰਿਤ ਨਗਰਪਾਲਿਕਾ ਸ਼ਿਕਾਇਤ ਟ੍ਰੈਕਿੰਗ ਅਤੇ ਹੱਲ ਪ੍ਰਣਾਲੀ।'
    ,'CivicPulse is an architectural frontend demonstration running exclusively in the browser using': 'CivicPulse ਸਿਰਫ਼ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਚੱਲਣ ਵਾਲਾ ਫਰੰਟਐਂਡ ਡੈਮੋ ਹੈ ਜੋ'
    ,'. It does not connect to live government databases, emergency lines, or actual municipal field dispatches.': ' ਦੀ ਵਰਤੋਂ ਕਰਦਾ ਹੈ। ਇਹ ਸਰਕਾਰੀ ਡਾਟਾਬੇਸ, ਐਮਰਜੈਂਸੀ ਸੇਵਾਵਾਂ ਜਾਂ ਅਸਲ ਨਗਰਪਾਲਿਕਾ ਟੀਮਾਂ ਨਾਲ ਨਹੀਂ ਜੁੜਦਾ।'
    ,'CivicPulse Municipal Portal. Demo Edition.': 'CivicPulse ਨਗਰਪਾਲਿਕਾ ਪੋਰਟਲ। ਡੈਮੋ ਸੰਸਕਰਣ।'
    ,'Designed with slate enterprise aesthetic': 'ਸਲੇਟ ਐਂਟਰਪ੍ਰਾਈਜ਼ ਰੂਪ ਵਿੱਚ ਡਿਜ਼ਾਈਨ ਕੀਤਾ'
    ,'Fully client-side React 19 architecture': 'ਪੂਰੀ ਤਰ੍ਹਾਂ ਕਲਾਇੰਟ-ਸਾਈਡ React 19 ਢਾਂਚਾ'
    ,'A centralized, high-transparency municipal grievance platform connecting citizens directly with field operations. Track verified resolution audits with real-time updates.': 'ਇੱਕ ਪਾਰਦਰਸ਼ੀ ਨਗਰਪਾਲਿਕਾ ਸ਼ਿਕਾਇਤ ਪਲੇਟਫਾਰਮ ਜੋ ਨਾਗਰਿਕਾਂ ਨੂੰ ਮੈਦਾਨੀ ਟੀਮਾਂ ਨਾਲ ਸਿੱਧਾ ਜੋੜਦਾ ਹੈ। ਤਸਦੀਕਸ਼ੁਦਾ ਹੱਲ ਅਤੇ ਤਾਜ਼ਾ ਅੱਪਡੇਟ ਵੇਖੋ।'
    ,'Active Ticket': 'ਸਰਗਰਮ ਟਿਕਟ'
    ,'Live Operations Dispatch': 'ਲਾਈਵ ਕਾਰਵਾਈ ਤੈਨਾਤੀ'
    ,'Crew On-Site': 'ਟੀਮ ਮੌਕੇ ’ਤੇ'
    ,'Triage': 'ਜਾਂਚ'
    ,'Target SLA: 5 Days Turnaround': 'ਟੀਚਾ SLA: 5 ਦਿਨਾਂ ਵਿੱਚ ਹੱਲ'
    ,'Inspect Live Dossier': 'ਮੌਜੂਦਾ ਰਿਕਾਰਡ ਵੇਖੋ'
    ,'Citizen User': 'ਨਾਗਰਿਕ ਵਰਤੋਂਕਾਰ'
    ,'Report & track grievances': 'ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ ਅਤੇ ਟ੍ਰੈਕ ਕਰੋ'
    ,'Municipal Administrator': 'ਨਗਰਪਾਲਿਕਾ ਪ੍ਰਸ਼ਾਸਕ'
    ,'City-wide complaint triage and assignment': 'ਸ਼ਹਿਰ-ਪੱਧਰੀ ਸ਼ਿਕਾਇਤ ਜਾਂਚ ਅਤੇ ਵੰਡ'
    ,'Public Works department workload': 'ਲੋਕ ਨਿਰਮਾਣ ਵਿਭਾਗ ਦਾ ਕੰਮ'
    ,'Sign In to Portal': 'ਪੋਰਟਲ ਵਿੱਚ ਸਾਈਨ ਇਨ ਕਰੋ'
    ,'New to CivicPulse?': 'CivicPulse ਲਈ ਨਵੇਂ ਹੋ?'
    ,'Security & Architecture Notice': 'ਸੁਰੱਖਿਆ ਅਤੇ ਢਾਂਚੇ ਬਾਰੇ ਸੂਚਨਾ'
    ,'Client-side role checks and local storage sessions are implemented strictly for front-end interface simulation. Because no backend server or cryptographic JWT authentication exists in this demo, credentials and permissions are simulated in browser memory.': 'ਕਲਾਇੰਟ-ਸਾਈਡ ਭੂਮਿਕਾ ਜਾਂਚ ਅਤੇ ਲੋਕਲ ਸਟੋਰੇਜ ਸੈਸ਼ਨ ਸਿਰਫ਼ ਫਰੰਟਐਂਡ ਡੈਮੋ ਲਈ ਹਨ। ਇਸ ਡੈਮੋ ਵਿੱਚ ਬੈਕਐਂਡ ਜਾਂ JWT ਪ੍ਰਮਾਣੀਕਰਨ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਲਾਗਇਨ ਅਤੇ ਇਜਾਜ਼ਤਾਂ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਹੀ ਦਰਸਾਈਆਂ ਜਾਂਦੀਆਂ ਹਨ।'
    ,'Create your citizen account': 'ਆਪਣਾ ਨਾਗਰਿਕ ਖਾਤਾ ਬਣਾਓ'
    ,'Join CivicPulse to report issues and track city responses.': 'ਮਸਲੇ ਦਰਜ ਕਰਨ ਅਤੇ ਸ਼ਹਿਰ ਦੀ ਕਾਰਵਾਈ ਟ੍ਰੈਕ ਕਰਨ ਲਈ CivicPulse ਨਾਲ ਜੁੜੋ।'
    ,'Full name': 'ਪੂਰਾ ਨਾਮ'
    ,'Email address': 'ਈਮੇਲ ਪਤਾ'
    ,'Phone number': 'ਫ਼ੋਨ ਨੰਬਰ'
    ,'Confirm password': 'ਪਾਸਵਰਡ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ'
    ,'Create account': 'ਖਾਤਾ ਬਣਾਓ'
    ,'Demo mode: your profile is saved in this browser. Passwords are not stored; use a backend before collecting real credentials.': 'ਡੈਮੋ ਮੋਡ: ਤੁਹਾਡੀ ਪ੍ਰੋਫ਼ਾਈਲ ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਸੰਭਾਲੀ ਜਾਂਦੀ ਹੈ। ਪਾਸਵਰਡ ਸਟੋਰ ਨਹੀਂ ਹੁੰਦੇ; ਅਸਲ ਜਾਣਕਾਰੀ ਲੈਣ ਤੋਂ ਪਹਿਲਾਂ ਬੈਕਐਂਡ ਵਰਤੋ।'
    ,'Already have an account?': 'ਕੀ ਤੁਹਾਡਾ ਖਾਤਾ ਪਹਿਲਾਂ ਹੀ ਹੈ?'
    ,'Please enter your email address.': 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਈਮੇਲ ਪਤਾ ਦਾਖਲ ਕਰੋ।'
    ,'Please enter a valid email address.': 'ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਈਮੇਲ ਪਤਾ ਦਾਖਲ ਕਰੋ।'
    ,'Authentication failed.': 'ਪ੍ਰਮਾਣੀਕਰਨ ਅਸਫਲ ਹੋਇਆ।'
    ,'e.g., citizen@civicpulse.org': 'ਉਦਾਹਰਨ: citizen@civicpulse.org'
    ,'Choose a password with at least 8 characters.': 'ਘੱਟੋ-ਘੱਟ 8 ਅੱਖਰਾਂ ਵਾਲਾ ਪਾਸਵਰਡ ਚੁਣੋ।'
    ,'The passwords do not match.': 'ਪਾਸਵਰਡ ਮੇਲ ਨਹੀਂ ਖਾਂਦੇ।'
    ,'How CivicPulse Resolves City Issues': 'CivicPulse ਸ਼ਹਿਰ ਦੇ ਮਸਲਿਆਂ ਨੂੰ ਕਿਵੇਂ ਹੱਲ ਕਰਦਾ ਹੈ'
    ,'Track Progress Transparently': 'ਤਰੱਕੀ ਨੂੰ ਪਾਰਦਰਸ਼ੀ ਢੰਗ ਨਾਲ ਟ੍ਰੈਕ ਕਰੋ'
    ,'Review Verified Resolution': 'ਤਸਦੀਕ ਕੀਤੇ ਹੱਲ ਦੀ ਸਮੀਖਿਆ ਕਰੋ'
    ,'Problem Categories & Routing': 'ਮਸਲਿਆਂ ਦੀਆਂ ਸ਼੍ਰੇਣੀਆਂ ਅਤੇ ਵਿਭਾਗ ਵੰਡ'
    ,'recorded cases': 'ਦਰਜ ਮਾਮਲੇ'
    ,'Auto-assigned to': 'ਆਪਣੇ ਆਪ ਸੌਂਪਿਆ ਗਿਆ'
    ,'Location & Address': 'ਟਿਕਾਣਾ ਅਤੇ ਪਤਾ'
    ,'e.g., Deep pothole near sector marketplace entrance': 'ਉਦਾਹਰਨ: ਸੈਕਟਰ ਬਾਜ਼ਾਰ ਦੇ ਨੇੜੇ ਸੜਕ ਵਿੱਚ ਡੂੰਘਾ ਟੋਆ'
    ,'Describe the problem, visible hazards, approximate dimensions, and how long the issue has persisted...': 'ਮਸਲੇ, ਦਿਖਣ ਵਾਲੇ ਖ਼ਤਰੇ, ਲਗਭਗ ਆਕਾਰ ਅਤੇ ਇਹ ਕਿੰਨੇ ਸਮੇਂ ਤੋਂ ਹੈ, ਬਾਰੇ ਦੱਸੋ...'
    ,'e.g., Crossroad 4, in front of Community Hall Gate 1': 'ਉਦਾਹਰਨ: ਕਰਾਸਰੋਡ 4, ਕਮਿਊਨਿਟੀ ਹਾਲ ਗੇਟ 1 ਦੇ ਸਾਹਮਣੇ'
    ,'Complaint title is required.': 'ਸ਼ਿਕਾਇਤ ਦਾ ਸਿਰਲੇਖ ਲੋੜੀਂਦਾ ਹੈ।'
    ,'Title must be at least 5 characters.': 'ਸਿਰਲੇਖ ਘੱਟੋ-ਘੱਟ 5 ਅੱਖਰਾਂ ਦਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।'
    ,'Title cannot exceed 100 characters.': 'ਸਿਰਲੇਖ 100 ਅੱਖਰਾਂ ਤੋਂ ਵੱਧ ਨਹੀਂ ਹੋ ਸਕਦਾ।'
    ,'Detailed description is required.': 'ਵਿਸਤ੍ਰਿਤ ਵੇਰਵਾ ਲੋੜੀਂਦਾ ਹੈ।'
    ,'Please provide more details (at least 15 characters).': 'ਕਿਰਪਾ ਕਰਕੇ ਹੋਰ ਵੇਰਵਾ ਦਿਓ (ਘੱਟੋ-ਘੱਟ 15 ਅੱਖਰ)।'
    ,'Description cannot exceed 1000 characters.': 'ਵੇਰਵਾ 1000 ਅੱਖਰਾਂ ਤੋਂ ਵੱਧ ਨਹੀਂ ਹੋ ਸਕਦਾ।'
    ,'Street address or landmark is required.': 'ਗਲੀ ਦਾ ਪਤਾ ਜਾਂ ਨਿਸ਼ਾਨੀ ਲੋੜੀਂਦੀ ਹੈ।'
    ,'Address must be at least 5 characters.': 'ਪਤਾ ਘੱਟੋ-ਘੱਟ 5 ਅੱਖਰਾਂ ਦਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।'
    ,'Go to Dashboard': 'ਡੈਸ਼ਬੋਰਡ ’ਤੇ ਜਾਓ'
    ,'Primary overview and metrics': 'ਮੁੱਖ ਸੰਖੇਪ ਅਤੇ ਅੰਕੜੇ'
    ,'Open City Issue Map & Heatmap': 'ਸ਼ਹਿਰ ਦਾ ਮਸਲਾ ਨਕਸ਼ਾ ਅਤੇ ਹੀਟਮੈਪ ਖੋਲ੍ਹੋ'
    ,'Schematic map with geo-located complaint pins': 'ਥਾਂ-ਅਧਾਰਿਤ ਸ਼ਿਕਾਇਤ ਨਿਸ਼ਾਨਾਂ ਵਾਲਾ ਨਕਸ਼ਾ'
    ,'Open Public Issue Board': 'ਜਨਤਕ ਮਸਲਾ ਬੋਰਡ ਖੋਲ੍ਹੋ'
    ,'Community-wide transparent grievances with upvoting': 'ਭਾਈਚਾਰੇ ਦੀਆਂ ਪਾਰਦਰਸ਼ੀ ਸ਼ਿਕਾਇਤਾਂ ਅਤੇ ਸਮਰਥਨ ਵੋਟਾਂ'
    ,'Report New Civic Grievance': 'ਨਵੀਂ ਨਾਗਰਿਕ ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ'
    ,'Citizen complaint submission workflow': 'ਨਾਗਰਿਕ ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰਨ ਦੀ ਪ੍ਰਕਿਰਿਆ'
    ,'Open Notification Center': 'ਸੂਚਨਾ ਕੇਂਦਰ ਖੋਲ੍ਹੋ'
    ,'System alerts and status updates': 'ਸਿਸਟਮ ਅਲਰਟ ਅਤੇ ਸਥਿਤੀ ਅੱਪਡੇਟ'
    ,'Type a complaint ID, sector name, action, or route...': 'ਸ਼ਿਕਾਇਤ ਆਈਡੀ, ਖੇਤਰ, ਕਾਰਵਾਈ ਜਾਂ ਰਸਤਾ ਲਿਖੋ...'
    ,'No matching complaints or actions found for': 'ਇਸ ਲਈ ਕੋਈ ਮਿਲਦੀ-ਜੁਲਦੀ ਸ਼ਿਕਾਇਤ ਜਾਂ ਕਾਰਵਾਈ ਨਹੀਂ ਮਿਲੀ'
    ,'to navigate': 'ਅੱਗੇ ਵਧਣ ਲਈ'
    ,'to select': 'ਚੁਣਨ ਲਈ'
    ,'to exit': 'ਬਾਹਰ ਜਾਣ ਲਈ'
    ,'CivicPulse Quick Command': 'CivicPulse ਤੁਰੰਤ ਕਮਾਂਡ'
    ,'Road Damage & Potholes': 'ਸੜਕਾਂ ਦਾ ਨੁਕਸਾਨ ਅਤੇ ਟੋਏ'
    ,'Garbage & Sanitation': 'ਕੂੜਾ ਅਤੇ ਸਫ਼ਾਈ'
    ,'Streetlight Failures': 'ਸਟ੍ਰੀਟ ਲਾਈਟਾਂ ਦੀ ਖ਼ਰਾਬੀ'
    ,'Water Leakage': 'ਪਾਣੀ ਦੀ ਲੀਕੇਜ'
    ,'Sewage & Drainage': 'ਸੀਵਰੇਜ ਅਤੇ ਨਿਕਾਸੀ'
    ,'Public Infrastructure': 'ਜਨਤਕ ਬੁਨਿਆਦੀ ਢਾਂਚਾ'
    ,'Public Works': 'ਲੋਕ ਨਿਰਮਾਣ ਵਿਭਾਗ'
    ,'Sanitation': 'ਸਫ਼ਾਈ ਵਿਭਾਗ'
    ,'Electrical Department': 'ਬਿਜਲੀ ਵਿਭਾਗ'
    ,'Water Supply': 'ਪਾਣੀ ਸਪਲਾਈ ਵਿਭਾਗ'
    ,'Drainage Department': 'ਨਿਕਾਸੀ ਵਿਭਾਗ'
    ,'Crater holes, road subsidence, surface erosion, and asphalt disintegration.': 'ਸੜਕਾਂ ਦੇ ਡੂੰਘੇ ਟੋਏ, ਧੱਸਣਾ, ਸਤਹ ਦਾ ਖੁਰਨਾ ਅਤੇ ਡਾਮਰ ਦਾ ਟੁੱਟਣਾ।'
    ,'Overflowing community bins, illegal dumpsites, and street sweeping requirements.': 'ਭਰੇ ਹੋਏ ਜਨਤਕ ਕੂੜੇਦਾਨ, ਗੈਰ-ਕਾਨੂੰਨੀ ਕੂੜਾ ਸੁੱਟਣ ਵਾਲੀਆਂ ਥਾਵਾਂ ਅਤੇ ਗਲੀ ਦੀ ਸਫ਼ਾਈ।'
    ,'Out-of-order lamp arrays, damaged poles, exposed wires, and dark public corridors.': 'ਖ਼ਰਾਬ ਸਟ੍ਰੀਟ ਲਾਈਟਾਂ, ਟੁੱਟੇ ਖੰਭੇ, ਨੰਗੀਆਂ ਤਾਰਾਂ ਅਤੇ ਹਨੇਰੇ ਜਨਤਕ ਰਸਤੇ।'
    ,'Burst supply mains, low pressure valves, continuous seepage, and pipeline breaks.': 'ਮੁੱਖ ਪਾਣੀ ਦੀਆਂ ਪਾਈਪਾਂ ਫਟਣਾ, ਘੱਟ ਦਬਾਅ ਵਾਲੇ ਵਾਲਵ, ਲਗਾਤਾਰ ਰਿਸਾਅ ਅਤੇ ਪਾਈਪਲਾਈਨ ਟੁੱਟਣਾ।'
    ,'Blocked culverts, overflowing manholes, stormwater flooding, and collapsed grills.': 'ਬੰਦ ਪੁਲੀਆਂ, ਉੱਪਰ ਤੱਕ ਭਰੇ ਮੈਨਹੋਲ, ਮੀਂਹ ਦੇ ਪਾਣੀ ਦਾ ਹੜ੍ਹ ਅਤੇ ਟੁੱਟੀਆਂ ਜਾਲੀਆਂ।'
    ,'Damaged bus stops, broken park fencing, damaged signage, and sidewalk hazards.': 'ਖ਼ਰਾਬ ਬੱਸ ਅੱਡੇ, ਪਾਰਕ ਦੀ ਟੁੱਟੀ ਵਾੜ, ਖ਼ਰਾਬ ਸਾਈਨਬੋਰਡ ਅਤੇ ਫੁੱਟਪਾਥ ਦੇ ਖ਼ਤਰੇ।'
    ,'Cumulative Inflow': 'ਕੁੱਲ ਦਰਜ ਸ਼ਿਕਾਇਤਾਂ'
    ,'Grievances recorded in local state': 'ਸਥਾਨਕ ਸਥਿਤੀ ਵਿੱਚ ਦਰਜ ਸ਼ਿਕਾਇਤਾਂ'
    ,'Active Operations': 'ਸਰਗਰਮ ਕਾਰਵਾਈਆਂ'
    ,'Crews currently deployed on-site': 'ਇਸ ਵੇਲੇ ਮੌਕੇ ’ਤੇ ਤਾਇਨਾਤ ਟੀਮਾਂ'
    ,'Verified Resolutions': 'ਤਸਦੀਕਸ਼ੁਦਾ ਹੱਲ'
    ,'Documented municipal closures': 'ਦਰਜ ਨਗਰਪਾਲਿਕਾ ਹੱਲ'
    ,'Resolution Index': 'ਹੱਲ ਸੂਚਕਾਂਕ'
    ,'Turnaround efficiency benchmark': 'ਹੱਲ ਦੀ ਕਾਰਗੁਜ਼ਾਰੀ ਦਾ ਮਾਪਦੰਡ'
    ,'Operational Workflow': 'ਕਾਰਜ-ਪ੍ਰਣਾਲੀ'
    ,'A 3-step lifecycle ensuring every grievance receives verifiable municipal attention.': 'ਤਿੰਨ-ਪੜਾਅ ਵਾਲੀ ਪ੍ਰਕਿਰਿਆ ਇਹ ਯਕੀਨੀ ਬਣਾਉਂਦੀ ਹੈ ਕਿ ਹਰ ਸ਼ਿਕਾਇਤ ’ਤੇ ਨਗਰਪਾਲਿਕਾ ਵੱਲੋਂ ਤਸਦੀਕਯੋਗ ਕਾਰਵਾਈ ਹੋਵੇ।'
    ,'Submit infrastructure or sanitation breakdowns with location, sector classification, severity tier, and photo evidence. Receive an instant traceable ID.': 'ਟਿਕਾਣੇ, ਖੇਤਰ, ਗੰਭੀਰਤਾ ਅਤੇ ਫੋਟੋ ਸਬੂਤ ਸਮੇਤ ਬੁਨਿਆਦੀ ਢਾਂਚੇ ਜਾਂ ਸਫ਼ਾਈ ਦੀ ਸਮੱਸਿਆ ਦਰਜ ਕਰੋ। ਤੁਰੰਤ ਟ੍ਰੈਕ ਕਰਨਯੋਗ ਆਈਡੀ ਪ੍ਰਾਪਤ ਕਰੋ।'
    ,'Follow chronological audit notes as municipal officers verify reports, assign departmental crews, and deploy supervisors on-site.': 'ਨਗਰਪਾਲਿਕਾ ਅਧਿਕਾਰੀਆਂ ਵੱਲੋਂ ਰਿਪੋਰਟਾਂ ਦੀ ਜਾਂਚ, ਵਿਭਾਗੀ ਟੀਮਾਂ ਦੀ ਨਿਯੁਕਤੀ ਅਤੇ ਨਿਗਰਾਨਾਂ ਨੂੰ ਮੌਕੇ ’ਤੇ ਭੇਜਣ ਬਾਰੇ ਲੜੀਵਾਰ ਆਡਿਟ ਨੋਟ ਵੇਖੋ।'
    ,'Inspect mandatory documented resolution notes upon completion. Simulated in-app notifications notify citizens the moment work concludes.': 'ਕੰਮ ਪੂਰਾ ਹੋਣ ’ਤੇ ਲਾਜ਼ਮੀ ਦਰਜ ਕੀਤੇ ਹੱਲ ਨੋਟ ਵੇਖੋ। ਕੰਮ ਮੁਕੰਮਲ ਹੁੰਦੇ ਹੀ ਐਪ ਦੀਆਂ ਸੂਚਨਾਵਾਂ ਨਾਗਰਿਕਾਂ ਨੂੰ ਦੱਸਦੀਆਂ ਹਨ।'
    ,'Standardized classification routes reports automatically to the appropriate municipal engineering branch.': 'ਮਿਆਰੀ ਵਰਗੀਕਰਨ ਰਿਪੋਰਟਾਂ ਨੂੰ ਆਪਣੇ ਆਪ ਸਬੰਧਤ ਨਗਰਪਾਲਿਕਾ ਇੰਜੀਨੀਅਰਿੰਗ ਵਿਭਾਗ ਤੱਕ ਪਹੁੰਚਾਉਂਦਾ ਹੈ।'
    ,'Open Governance Standards': 'ਖੁੱਲ੍ਹੇ ਪ੍ਰਸ਼ਾਸਨ ਦੇ ਮਿਆਰ'
    ,'Accountability Through Immutable Audit Logs': 'ਨਾ-ਬਦਲੇ ਜਾ ਸਕਣ ਵਾਲੇ ਆਡਿਟ ਲੌਗਾਂ ਰਾਹੀਂ ਜਵਾਬਦੇਹੀ'
    ,'Every status progression, departmental handover, and resolution documentation is immutably timestamped and recorded. Citizens and municipal directors share complete visibility without hidden queues.': 'ਸਥਿਤੀ ਵਿੱਚ ਹਰ ਤਬਦੀਲੀ, ਵਿਭਾਗੀ ਹਵਾਲਗੀ ਅਤੇ ਹੱਲ ਦਾ ਦਸਤਾਵੇਜ਼ ਅਟੱਲ ਸਮਾਂ-ਮੋਹਰ ਨਾਲ ਦਰਜ ਹੁੰਦਾ ਹੈ। ਨਾਗਰਿਕਾਂ ਅਤੇ ਨਗਰਪਾਲਿਕਾ ਅਧਿਕਾਰੀਆਂ ਨੂੰ ਬਿਨਾਂ ਲੁਕੀਆਂ ਕਤਾਰਾਂ ਦੇ ਪੂਰੀ ਜਾਣਕਾਰੀ ਮਿਲਦੀ ਹੈ।'
    ,'Submit First Grievance': 'ਪਹਿਲੀ ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ'
    ,'Read Policy FAQs': 'ਨੀਤੀ ਬਾਰੇ ਆਮ ਸਵਾਲ ਪੜ੍ਹੋ'
    ,'Sample Audit Trail': 'ਆਡਿਟ ਰਿਕਾਰਡ ਦੀ ਉਦਾਹਰਨ'
    ,'Resolved & Closed': 'ਹੱਲ ਹੋਇਆ ਅਤੇ ਬੰਦ'
    ,'Compactor deployed; area sanitized': 'ਕੂੜਾ ਸੰਕੁਚਿਤ ਕਰਨ ਵਾਲੀ ਮਸ਼ੀਨ ਭੇਜੀ; ਇਲਾਕਾ ਸਾਫ਼ ਕੀਤਾ'
    ,'Supervisor': 'ਨਿਗਰਾਨ'
    ,'In Progress & Field Dispatch': 'ਕੰਮ ਜਾਰੀ ਅਤੇ ਮੈਦਾਨੀ ਟੀਮ ਰਵਾਨਾ'
    ,'Asphalt patch crew dispatched under': 'ਸੜਕ ਮੁਰੰਮਤ ਟੀਮ ਰਵਾਨਾ ਕੀਤੀ, ਇੰਜੀਨੀਅਰ'
    ,'Under Review & Assigned': 'ਸਮੀਖਿਆ ਅਧੀਨ ਅਤੇ ਸੌਂਪੀ ਗਈ'
    ,'Classified and routed to Public Works': 'ਵਰਗੀਕ੍ਰਿਤ ਕਰਕੇ ਲੋਕ ਨਿਰਮਾਣ ਵਿਭਾਗ ਨੂੰ ਭੇਜਿਆ'
  }
};

const LanguageContext = createContext(null);

const getInitialLanguage = () => {
  try {
    const storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return SUPPORTED_LANGUAGES.includes(storedLanguage) ? storedLanguage : 'en';
  } catch (error) {
    console.warn('[CivicPulse Language] Failed to read saved language:', error);
    return 'en';
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch (error) {
      console.error('[CivicPulse Language] Failed to save selected language:', error);
    }
  }, [language]);

  const t = useCallback((text) => translations[language]?.[text] || text, [language]);
  const value = useMemo(() => ({ language, setLanguage, t }), [language, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
