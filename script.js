//complete this code
class Rectangle {
	constructor(width,height){
		this.width = width;
		this.height = height
	}
    get  width(){
		return this.width;
	}
	get height(){
		return this.height;
	}

	getArea(width,height){
		return this.width*this.height;
	}
}
class Square extends Rectangle{
     constructor(side){
		 this.side = side;
		 cosnt rectangle = new Rectangle(side,side);
	 }

	 getPerimeter(side){
		 return 4 * side;
	 }
   
      
	
}


// Do not change the code below this line
window.Rectangle = Rectangle;
window.Square = Square;
const rectangle = new Rectangle(15,10);
console.log(rectangle.width);
console.log(rectangle.height);
console.log(rectangle.getArea());

const square = new Square(8);
console.log(square.width);
console.log(square.height);
console.log(square.getArea());
console.log(square.getPerimeter());
