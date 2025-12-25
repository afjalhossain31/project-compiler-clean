import java.util.Scanner;

class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        for (int i = 1; i <= 3; i++) {
            System.out.println("Enter User " + i + " Name:");
            String name = sc.next();

            System.out.println("Enter User " + i + " Age:");
            int age = sc.nextInt();

            System.out.println("User " + i + " Details:");
            System.out.println("Name: " + name);
            System.out.println("Age: " + age);
            System.out.println("------------------");
        }
    }
}
