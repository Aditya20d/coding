class CreateArray {
  constructor(){
    this.length = 0;
    this.data = {}
  }

   Push(element){
    this.data[this.length] = element;
    this.length++;
    return this.data;
  }

  get(index){
    return this.data[index];
  }
  pop(index)
}


const arr = new CreateArray();


console.log(arr.Push("hello"))

console.log(arr.Push("bye"))

console.log(arr.get(0))