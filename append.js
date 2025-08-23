console.log('append js connected')

const mainContainer = document.getElementById('main-container');

// now create section

const sectionPart = document.createElement('section');

// adding the section to main

mainContainer.appendChild(sectionPart);

// now create and add child to the section

const h1 = document.createElement('h1');
h1.innerText = 'Foods that I love';
// adding
sectionPart.appendChild(h1);

// adding more child to section(ul)
const ul = document.createElement('ul');
sectionPart.appendChild(ul);

// adding li to the ul
const li1 = document.createElement('li');
li1.innerText = 'Biriyani';

// adding second li to the ul
ul.appendChild(li1);
const li2 = document.createElement('li');
li2.innerText = 'Mutton Kacchi';
ul.appendChild(li2);



// there's more easier way to create and add element to HTML.

const anotherSection = document.createElement('section');

// adding
mainContainer.appendChild(anotherSection);

// adding child to another section

anotherSection.innerHTML = `
<h1> Subjects that I study</h1>
<ul>
<li>physics</li>
<li>chemistry</li>
<li>Biology</li>
<li>Computer Science</li>
<li>Now Web development</li>
</ul>
`