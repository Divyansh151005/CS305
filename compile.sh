#!/bin/bash
# Simple compilation script for the library management system

echo "Compiling Library Management System..."
mkdir -p bin
javac -d bin src/com/library/*.java HelloWorld.java

if [ $? -eq 0 ]; then
    echo "Compilation successful!"
    echo ""
    echo "To run HelloWorld: java -cp bin HelloWorld"
    echo "To run Library System: java -cp bin com.library.Main"
else
    echo "Compilation failed!"
    exit 1
fi
