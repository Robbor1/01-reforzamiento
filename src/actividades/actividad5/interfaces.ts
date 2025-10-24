console.log("Fase 1. Modelado básico con interfaces");

// Modelado de la interface Student
export interface Student {
    readonly id: string;
    name: string,
    email?: string,  // Opcional
    progress: number // 0..100
}

// Modelado de la interface Course
export interface Course {
    readonly id: string;
    title: string,
    units: number   // horas o créditos
}

export const stdnt1: Student = {
    id: 'stu-001',
    name: 'Ana',
    progress: 82
    // role: 'admin' // Error si lo descomentas: propiedad no declarada
};

console.log(stdnt1);

/* Fase 2 */
console.log('\n\n ----- Fase 2. Inmutabilidad y colecciones legibles ------ \n\n');

// Modelado de la interface Enrollment
export interface Enrollment {
    readonly studentId: string;
    readonly courseId: string;
    status: 'active' | 'completed' | 'dropped';
}

export const e1: Enrollment = {
    studentId: 'stu-002',
    courseId: 'c-101',
    status: 'active' // Solo acepta active, completed y dropped
}

export const students: ReadonlyArray<Student> = [
    { id: 'stu-003', name: 'Roberto', progress: 50},
    { id: 'stu-004', name: 'Cristiano', progress: 90},
    { id: 'stu-005', name: 'Messi', progress: 92}
]

export const courses: ReadonlyArray<Course> = [
    { id: 'c-101', title: 'JS/TS Basic', units: 20},
    { id: 'c-102', title: 'Frontend', units: 40},
    { id: 'c-103', title: 'Backend', units: 40}
]

console.log(students, courses);

/* Fase. 3 */
console.log('\n\n ----- Fase 3. Composición: extends y segregación de interface ------ \n\n');

export interface withTimestamps {
    readonly createAt: Date;
    readonly updateAt: Date;
}

export interface EnrollmentStudent extends Student, withTimestamps {
    courseId: string;
}


export const stdn3: EnrollmentStudent = {
    id: 'stu-103',
    name: 'Roberto',
    progress: 90,
    courseId: 'C-102',
    createAt: new Date,
    updateAt: new Date
}

console.log(stdn3);

/* Fase. 4 */
console.log('\n\n ----- Fase 4. Funciones puras que consumen interface ------ \n\n');

export function formatStudent(s: Student): string{
    const p = Math.max(0, Math.min(100, s.progress));
    return `${s.name} - ${p}%`;
}


export function findCourseId(list: ReadonlyArray<Course>, id: string)
    : Course | undefined {
        return list.find(c => c.id === id);
    }


export function computerWorkLoad(list: ReadonlyArray<Course>): number {
    return list.reduce((acc, c) => acc + c.units, 0);
}


/* Fase. 5 */
console.log('\n\n ----- Fase 5. Contratos de resultado (interfaces + unión discriminada) ------ \n\n');

// Maneja éxito/error de forma explícita y exhaustiva.
export interface Success<T> { ok: true; data: T; }
export interface Failure { ok: false; error: string; }
export type Result<T> = Success<T> | Failure;
export function getStudent(id: string): Result<Student> {
const found = students.find(s => s.id === id);
return found ? { ok: true, data: found } : { ok: false, error: 'Student not found' };
}

export function renderResult<T>(r: Result<T>, onOk: (v: T) => string): string {
    switch (r.ok) {
    case true: return onOk(r.data);
    case false: return `⚠️ ${r.error}`;
    // Exhaustividad cubierta por el discriminante booleano `ok`
    }
}

const findStudent = getStudent('stu-003');
console.log(findStudent);

console.log(renderResult(findStudent, s => `Seleccionado: ${s.name} (${s.progress}%)`));

/* Fase. 6 */
console.log('\n\n ----- Fase 6. Render minimalista en el DOM ------ \n\n');

export function renderList(title: string, items: ReadonlyArray<string>): string {
    return `
    <section class="card">
    <h2>${title}</h2>
    <ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>
    </section>
    `
}

export function renderActivity5(): string {
    const listA = students.map(formatStudent);
    const workload = computerWorkLoad(courses);

    const studentBlock = renderList('Students', listA);
    const courseBlock = renderList('Courses', courses.map(c => `${c.title} - ${c.units}h`));

    const studentData = getStudent('stu-005');
    const details = renderResult(studentData , v => `Seleccionado: ${v.name} (${v.progress}%)`);

    return `
    ${studentBlock}
    ${courseBlock}
    <section class="card"><p>${details}</p><p>Total carga: ${workload}h</p></section>
    `
}