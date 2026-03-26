<template></template>

<script lang="ts" setup name="TS">
  // 类接口

  interface Clock {
    name: string;
    age: number;
  }

  class Student implements Clock {
    name: string;
    age: number;
    constructor(n: string, a: number) {
      this.name = n;
      this.age = a;
    }
  }

  const student1 = new Student('张三', 18);

  // 类静态部分与实例部分
  interface ClockConstructor {
    new (hour: number, minute: number): ClockInterface;
  }
  interface ClockInterface {
    tick(): void;
  }

  function createClock(
    ctor: ClockConstructor, //类名
    hour: number,
    minute: number
  ): ClockInterface {
    return new ctor(hour, minute);
  }

  class DigitalClock implements ClockInterface {
    constructor(h: number, m: number) {}
    tick() {
      console.log('beep beep');
    }
  }
  class AnalogClock implements ClockInterface {
    constructor(h: number, m: number) {}
    tick() {
      console.log('tick tock');
    }
  }

  let digital = createClock(DigitalClock, 12, 17);
  let analog = createClock(AnalogClock, 7, 32);
</script>

<style scoped></style>
