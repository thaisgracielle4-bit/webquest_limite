var tabButtons = document.querySelectorAll('.tab-btn');
var tabContents = document.querySelectorAll('.tab-content');

function switchTab(tabId) {
    tabContents.forEach(function(content) {
        content.classList.remove('active');
    });

    tabButtons.forEach(function(btn) {
        btn.classList.remove('active');
    });

    var selectedContent = document.getElementById(tabId);
    if (selectedContent) {
        selectedContent.classList.add('active');
    }

    var selectedButton = document.querySelector('[data-tab="' + tabId + '"]');
    if (selectedButton) {
        selectedButton.classList.add('active');
    }

    try {
        localStorage.setItem('currentTab', tabId);
    } catch (e) {
        console.log('localStorage nao disponivel');
    }
}

tabButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        var tabId = this.getAttribute('data-tab');
        if (tabId) {
            switchTab(tabId);
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    var savedTab = null;
    try {
        savedTab = localStorage.getItem('currentTab');
    } catch (e) {
        console.log('localStorage nao disponivel');
    }
    
    if (savedTab && document.getElementById(savedTab)) {
        switchTab(savedTab);
    } else {
        switchTab('introducao');
    }
});

console.log('WebQuest: Desvendando os Limites - OK!');
