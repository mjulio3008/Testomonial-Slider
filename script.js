
const testimonials = [
    {
        name: "John Doe",
        photoUrl: "https://images.unsplash.com/photo-1672863601285-253fc82db868?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        text: "Como usuário de longa data dos produtos Apple, posso afirmar com segurança que seu compromisso com a qualidade e a inovação é incomparável. A integração perfeita entre os dispositivos não só aumenta a produtividade, como também enriquece as tarefas diárias. A Apple sempre ofereceu um serviço excepcional, tornando minha experiência agradável e eficiente.",
    },
    {
        name: "Cherise G",
        photoUrl: "https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGVyZmlsfGVufDB8fDB8fHww",
        text: "Como profissional dedicado na área de tecnologia, sempre confiei nos produtos da Apple por seu desempenho incomparável e design centrado no usuário. A interface intuitiva e a integração perfeita entre dispositivos aumentaram significativamente minha produtividade. Recomendo fortemente a Apple para qualquer pessoa que queira aprimorar sua experiência de trabalho.",
    },
    {
        name: "Rick F.",
        photoUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dXN1JUMzJUExcmlvc3xlbnwwfHwwfHx8MA%3D%3D",
        text: "A Apple transformou a maneira como realizo minhas tarefas diárias. A inovação por trás de cada produto é notável, e o suporte da equipe Apple é sempre profissional e prestativo. Com meus dispositivos Apple, sinto-me capacitado para alcançar meus objetivos com eficiência e eficácia. Obrigado, Apple, por ser um parceiro na minha jornada profissional.",
    },
];

const imgEl = document.querySelector("img");
const textEl = document.querySelector(".text");
const usernameEl = document.querySelector(".username");

let idx = 0;

updateTestimonial();

function updateTestimonial(){
    const {name, photoUrl, text} =
    testimonials[idx];
    imgEl.src = photoUrl;
    textEl.innerText = text;
    usernameEl.innerText = name;
    idx++;
    if(idx === testimonials.length){
        idx = 0;
    }
    setTimeout(() => {
        updateTestimonial()
    }, 10000)
}