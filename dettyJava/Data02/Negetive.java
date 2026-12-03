public class Negetive {
    public static void main(String[] args) {
        Negetive n = new Negetive();
        int[] arr = {1, -2, 3, -4, 5, -6};
        int count = n.countNegatives(arr);
        System.out.println("Count of negative numbers: " + count);
    }

    public int countNegatives(int[] arr) {
        int count = 0;
        for (int num : arr) {
            if (num < 0) {
                count++;
            }
    }
    return count;
    }
}