// Mapping inputs to preview elements
const bindings = [
    { input: 'inp-name', preview: 'prev-name' },
    { input: 'inp-title', preview: 'prev-title' },
    { input: 'inp-location', preview: 'prev-location', prefix: '📍 ' },
    { input: 'inp-phone', preview: 'prev-phone', prefix: '📞 ' },
    { input: 'inp-email', preview: 'prev-email', prefix: '📧 ' },
    { input: 'inp-exp-title', preview: 'prev-exp-title' },
    { input: 'inp-exp-company', preview: 'prev-exp-company' },
    { input: 'inp-exp-date', preview: 'prev-exp-date' },
];

bindings.forEach(({ input, preview, prefix = '' }) => {
    const inputEl = document.getElementById(input);
    const previewEl = document.getElementById(preview);
    
    inputEl.addEventListener('input', () => {
        previewEl.innerText = inputEl.value ? prefix + inputEl.value : (prefix ? prefix + '...' : '...');
    });
});

document.getElementById('inp-linkedin').addEventListener('input', (e) => {
    const prev = document.getElementById('prev-linkedin');
    prev.innerText = e.target.value ? '🔗 LinkedIn' : '🔗 ...';
    prev.href = e.target.value || '#';
});

document.getElementById('inp-github').addEventListener('input', (e) => {
    const prev = document.getElementById('prev-github');
    prev.innerText = e.target.value ? '💻 GitHub' : '💻 ...';
    prev.href = e.target.value || '#';
});

document.getElementById('inp-summary').addEventListener('input', (e) => {
    document.getElementById('prev-summary').innerText = e.target.value || 'Your professional summary will appear here...';
});

document.getElementById('inp-exp-desc').addEventListener('input', (e) => {
    const ul = document.getElementById('prev-exp-desc');
    const lines = e.target.value.split('\n').filter(line => line.trim() !== '');
    
    if (lines.length > 0) {
        ul.innerHTML = lines.map(line => '<li>' + line + '</li>').join('');
    } else {
        ul.innerHTML = '<li>Experience details will appear here...</li>';
    }
});

document.getElementById('inp-skills').addEventListener('input', (e) => {
    const container = document.getElementById('prev-skills');
    const skills = e.target.value.split(',').map(s => s.trim()).filter(s => s !== '');
    
    if (skills.length > 0) {
        container.innerHTML = skills.map(skill => '<span class=\"skill-badge\">' + skill + '</span>').join('');
    } else {
        container.innerHTML = '<span class=\"skill-badge\">Skill 1</span>';
    }
});

document.getElementById('generateBtn').addEventListener('click', () => {
    const name = document.getElementById('inp-name').value;
    const title = document.getElementById('inp-title').value;
    const skills = document.getElementById('inp-skills').value;
    
    if (!name && !title && !skills) {
        alert('Please fill in your name, title, or skills first!');
        return;
    }
    
    const summaryParts = [];
    if (name) summaryParts.push(name + ' is a dedicated professional');
    if (title) summaryParts.push('specializing as a ' + title);
    if (skills) summaryParts.push('with expertise in ' + skills);
    
    const summary = summaryParts.join(' ') + '. Passionate about delivering quality results and continuous learning.';
    document.getElementById('inp-summary').value = summary;
    document.getElementById('prev-summary').innerText = summary;
});

document.getElementById('downloadBtn').addEventListener('click', () => {
    window.print();
});