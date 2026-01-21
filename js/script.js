let light = document.getElementById('light');
let dark = document.getElementById('dark');
let green = document.getElementById('green');


light.addEventListener('click', () => {
    document.body.style.background = '#EBEBEB'
    text.style.color = '#001BB7'
});

dark.addEventListener('click', () => {
    document.body.style.background = '#000000'
    text.style.color = '#FFFFFF'
});
btn.addEventListener('click', () => {
    green.style.color = '#93BD57'
    green.style.fontSize = '40px'
    green.style.fontWeight = 'bold'
    green.style.fontFamily = 'Arial'
    green.style.textAlign = 'center'
    green.style.lineHeight = '2'
    green.style.textTransform = 'uppercase'
    green.style.border = '2px solid #980404'
    green.style.padding = '10px'
    green.style.margin = '20px auto'
    green.style.width = 'fit-content'
    green.style.boxShadow = '2px 2px 10px rgba(0,0,0,0.3)';
    green.style.backgroundColor = '#F0F8FF'
});
