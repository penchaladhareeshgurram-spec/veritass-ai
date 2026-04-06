public class SampleProgram {
    
    // Main method - entry point of the program
    public static void main(String[] args) {
        System.out.println("Welcome to Sample Java Program!");
        
        // Variables and printing
        String name = "Java Developer";
        int age = 25;
        double salary = 50000.50;
        
        System.out.println("\n--- Employee Information ---");
        System.out.println("Name: " + name);
        System.out.println("Age: " + age);
        System.out.println("Salary: $" + salary);
        
        // Simple calculator operations
        System.out.println("\n--- Calculator ---");
        int num1 = 15;
        int num2 = 7;
        
        System.out.println("Addition: " + num1 + " + " + num2 + " = " + add(num1, num2));
        System.out.println("Subtraction: " + num1 + " - " + num2 + " = " + subtract(num1, num2));
        System.out.println("Multiplication: " + num1 + " * " + num2 + " = " + multiply(num1, num2));
        System.out.println("Division: " + num1 + " / " + num2 + " = " + divide(num1, num2));
        
        // Loop example
        System.out.println("\n--- Numbers 1 to 5 ---");
        for (int i = 1; i <= 5; i++) {
            System.out.println("Number: " + i);
        }
    }
    
    // Method to add two numbers
    public static int add(int a, int b) {
        return a + b;
    }
    
    // Method to subtract two numbers
    public static int subtract(int a, int b) {
        return a - b;
    }
    
    // Method to multiply two numbers
    public static int multiply(int a, int b) {
        return a * b;
    }
    
    // Method to divide two numbers
    public static double divide(int a, int b) {
        return (double) a / b;
    }
}
