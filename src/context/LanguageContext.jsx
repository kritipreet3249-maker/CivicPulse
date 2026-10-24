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
    'Export Report': 'रिपोर्ट निर्यात करें',
    'Download CSV report': 'CSV रिपोर्ट डाउनलोड करें',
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
    'Export Report': 'ਰਿਪੋਰਟ ਐਕਸਪੋਰਟ ਕਰੋ',
    'Download CSV report': 'CSV ਰਿਪੋਰਟ ਡਾਊਨਲੋਡ ਕਰੋ',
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
