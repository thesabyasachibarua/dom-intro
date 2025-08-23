const sectionStyle = document.querySelectorAll('.visiting');

  for(const section of sectionStyle){
            // console.log(section);
            // section.style.backgroundColor = 'yellow';
            // section.style.
            section.classList.add('section-style');
            

            
        }

        const idmanipulation = document.getElementById('dom-js');
        console.log(idmanipulation);
        // idmanipulation.style.color = 'blue';
        // idmanipulation.style.backgroundColor = 'orange';
        // idmanipulation.style.borderRadius = '10px';
        // idmanipulation.style.border = '5px solid black';
        // idmanipulation.classList.add('section-style');


        // creating then adding element through dom js into html

        //1. first create the element

        const addElement = document.createElement('li');
        addElement.innerText = 'Swizerland, I want to visit the most there';

        //2. now find the place where this element should be added or want to add

        const parentElement = document.getElementById('place-visit');

        //3. adding the element to the parent 

        parentElement.appendChild(addElement);

        // this will show in the html page