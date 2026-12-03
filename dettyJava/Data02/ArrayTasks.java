public class ArrayTasks {
    
    // Overloaded Method 1: takes array
    public int findSecondLargest(int[] arr) {
        if (arr.length < 2) return -1;
        
        int largest = Integer.MIN_VALUE;
        int secondLargest = Integer.MIN_VALUE;
        
        for (int num : arr) {
            if (num > largest) {
                secondLargest = largest;
                largest = num;
            } else if (num > secondLargest && num != largest) {
                secondLargest = num;
            }
        }
        return secondLargest;
    }
    
    // Overloaded Method 2: same name, but takes List (overloading example)
    public int findSecondLargest(java.util.List<Integer> list) {
        int[] arr = list.stream().mapToInt(i->i).toArray();
        return findSecondLargest(arr); // call first method
    }

    public static void main(String[] args) {
        ArrayTasks t = new ArrayTasks();
        int[] arr = {10, 5, 8, 20, 15};
        System.out.println(t.findSecondLargest(arr)); // 15
    }
}