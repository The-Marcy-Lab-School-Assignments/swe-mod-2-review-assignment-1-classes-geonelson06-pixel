# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Song` and a `MediaItem` have an inheritance relationship because "a song is a type of media item". Meanwhile a team and player have a composition relationship because "a team has many players".

1. A `Car` class and an `Engine` class, where a car contains an engine
2. A `Dog` class and an `Animal` class, where a dog is a type of animal
3. A `Classroom` class and a `Student` class, where a classroom contains multiple students
4. A `Rectangle` class and a `Shape` class, where a rectangle is a type of shape
5. A `Computer` class and a `CPU` class, where a computer contains a CPU
6. A `Manager` class and an `Employee` class, where a manager is a type of employee

### Response 1

1. Composition — This is a composition relationship because a car has an engine. The engine is a separate component that exists as part of the car, but it is not a type of car.
2. Inheritance — This is an inheritance relationship because a dog is an animal. The Dog class would extend the Animal class and inherit its shared properties and behaviors.
3. Composition — This is a composition relationship because a classroom has many students. Students exist independently of the classroom and are not a type of classroom.
4. Inheritance — This is an inheritance relationship because a rectangle is a shape. A Rectangle class would extend a Shape class and reuse common shape-related behavior.
5. Composition — This is a composition relationship because a computer has a CPU. The CPU is a component inside the computer, not a specialized type of computer.
6. Inheritance — This is an inheritance relationship because a manager is an employee. A Manager class would extend the Employee class and add additional responsibilities.

## Question 2

In Problem 1, you are asked to implement a `Song`, `Podcast`, and `Audiobook` classes that all extend the `MediaItem` base class. Each class has their own `play()` method. This demonstrates **polymorphism**.

In your own words, explain what polymorphism means and why it is useful. Use the `MediaItem` example from this assignment to support your explanation.

### Response 2

Your response...

Polymorphism means that different classes can share the same method name but provide their own specific implementation of that method. This allows objects of different types to be treated the same way while still behaving differently.

In the MediaItem example, Song, Podcast, and Audiobook all extend the MediaItem base class and each has its own play() method. Even though the method name is the same, calling play() on a Song might play music, while calling play() on a Podcast plays an episode, and calling it on an Audiobook plays a chapter. This is useful because the program can call play() on any MediaItem without needing to know the specific subclass, making the code more flexible and easier to maintain.

## Question 3

In JavaScript classes, properties and methods can be either **instance-level** or **static**.

a) What is the difference between an instance property and a static property?

b) Give an example of when you would want to use a static property or method instead of an instance property or method.

### Response 3

a) An instance property belongs to a specific object created from a class, meaning each instance has its own copy of that data. A static property belongs to the class itself and is shared across all instances.

b) A static property or method is useful when the data or behavior applies to the class as a whole rather than individual objects. For example, a static totalSongs property on a Song class could track how many Song instances have been created, since that information should be shared across all songs instead of stored on each one.