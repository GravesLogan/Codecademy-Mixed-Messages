const intros = ['Once upon a time', 'Long ago', 'In a distant land', 'In a small village',
    'In a galaxy far, far away', 'In the beginning', 'Many years ago', 'In a quiet town',
    ,'In a bustling city', 'In a forgotten realm'];

const characters = ['a brave knight', 'a clever fox', 'a wise cat', 'a tired man', 'a lonely princess',
    'a curious child', 'a mischievous elf', 'a wandering bard', 'a fierce warrior', 'a gentle giant',
    'a cunning thief', 'a kind-hearted healer', 'a mysterious stranger', 'a loyal friend', 'a powerful wizard'];

const missions = ['attempted to save the kingdom', 'sought a hidden treasure', 'tried to find true love',
    'fought against an evil sorcerer', 'embarked on a grand adventure', 'discovered a secret passage',
    'uncovered an ancient prophecy', 'battled fierce monsters', 'solved a perplexing mystery', 'defended their village from invaders',
    'learned the value of friendship', 'overcame great obstacles', 'found their true purpose', 'faced their deepest fears',
    'brought peace to a war-torn land'];


const createStory = () => {
    const intro = intros[Math.floor(Math.random() * intros.length)];
    const character = characters[Math.floor(Math.random() * characters.length)];
    const mission = missions[Math.floor(Math.random() * missions.length)];

    console.log(`${intro}, ${character} ${mission}.`);
}

createStory();