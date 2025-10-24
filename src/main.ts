import './style.css'
/* import './base/01-const-let.ts' */
/* import './base/02-template-string.ts' */
/* import './base/03-Objetos-Literales.ts' */
/* import './actividades/actividad3/01-template-html.ts' */
/* import { renderFase4TemplateHtml } from './actividades/actividad3/01-template-html.ts' */
/* import { MiniReto } from './actividades/actividad3/01-template-html.ts' */
/* import './actividades/actividad4/objetos-literales.ts'
import { renderListHTML } from './actividades/actividad4/objetos-literales.ts' */
/* import './actividades/actividad5/interfaces.ts' */
/* import { formatStudent, stdnt1, findCourseId, courses, computerWorkLoad} from './actividades/actividad5/interfaces.ts' */
/* import { renderActivity5 } from './actividades/actividad5/interfaces.ts' */
/* import './actividades/actividad6/arrays.ts' */
/* import './actividades/Actividad7/functions.ts' */
/* import './actividades/actividad8/desestructuracion.ts' */
/* import './actividades/actividad9/arrays-desestructuring.ts' */
/* import './actividades/actividad10/interfaces-nums.ts' */
/* import './actividades/actividad11/promises.ts' */
/* import './actividades/actividad12/fetch-api.ts' */
import './actividades/actividad13/async-await.ts'

const course = findCourseId(courses, 'c-103');
const hoursCourses = computerWorkLoad(courses);

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <div>
      ${ renderListHTML() }
    </div>
    <section>
    ${ renderActivity5() }
    </section>
    <section>
    ${ formatStudent(stdnt1) }
    <br>
    ${ formatStudent({ 
      id: 'stu-007', 
      name: 'Cuactemoc Blanco', 
      progress: 40}) }
    </section>
    <section>
    <p> Curso: ${course?.id} </p>
    <p> Título: ${course?.title} </p>
    <p> Horas del curso: ${course?.units} </p>
    </section>
    </section>
    <section>
    <p> Horas de todos los cursos: ${hoursCourses} </p>
    </section>
  </div>
`

