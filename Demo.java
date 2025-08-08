enum Status {
    Running, stop, sleep;
}

class Demo {

    public static void main(String[] args) {
        Status[] s = Status.values();
        System.out.println(s[2]);
    }
}