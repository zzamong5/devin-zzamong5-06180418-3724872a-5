"""Comprehensive tests for data_structures module (previously 0% coverage)."""

import pytest

from src.data_structures import LinkedList, Queue, Stack


class TestStack:
    def test_push_and_pop(self):
        stack = Stack()
        stack.push(1)
        stack.push(2)
        stack.push(3)
        assert stack.pop() == 3
        assert stack.pop() == 2
        assert stack.pop() == 1

    def test_peek(self):
        stack = Stack()
        stack.push("a")
        stack.push("b")
        assert stack.peek() == "b"
        assert stack.size() == 2

    def test_is_empty(self):
        stack = Stack()
        assert stack.is_empty() is True
        stack.push(42)
        assert stack.is_empty() is False

    def test_size(self):
        stack = Stack()
        assert stack.size() == 0
        stack.push(1)
        stack.push(2)
        assert stack.size() == 2
        stack.pop()
        assert stack.size() == 1

    def test_pop_empty_raises(self):
        stack = Stack()
        with pytest.raises(IndexError, match="Cannot pop from an empty stack"):
            stack.pop()

    def test_peek_empty_raises(self):
        stack = Stack()
        with pytest.raises(IndexError, match="Cannot peek at an empty stack"):
            stack.peek()


class TestQueue:
    def test_enqueue_and_dequeue(self):
        queue = Queue()
        queue.enqueue("first")
        queue.enqueue("second")
        queue.enqueue("third")
        assert queue.dequeue() == "first"
        assert queue.dequeue() == "second"
        assert queue.dequeue() == "third"

    def test_front(self):
        queue = Queue()
        queue.enqueue(10)
        queue.enqueue(20)
        assert queue.front() == 10
        assert queue.size() == 2

    def test_is_empty(self):
        queue = Queue()
        assert queue.is_empty() is True
        queue.enqueue("x")
        assert queue.is_empty() is False

    def test_size(self):
        queue = Queue()
        assert queue.size() == 0
        queue.enqueue(1)
        queue.enqueue(2)
        queue.enqueue(3)
        assert queue.size() == 3
        queue.dequeue()
        assert queue.size() == 2

    def test_dequeue_empty_raises(self):
        queue = Queue()
        with pytest.raises(IndexError, match="Cannot dequeue from an empty queue"):
            queue.dequeue()

    def test_front_empty_raises(self):
        queue = Queue()
        with pytest.raises(IndexError, match="Cannot peek at an empty queue"):
            queue.front()


class TestLinkedList:
    def test_append(self):
        ll = LinkedList()
        ll.append(1)
        ll.append(2)
        ll.append(3)
        assert ll.to_list() == [1, 2, 3]

    def test_prepend(self):
        ll = LinkedList()
        ll.prepend(1)
        ll.prepend(2)
        ll.prepend(3)
        assert ll.to_list() == [3, 2, 1]

    def test_delete_head(self):
        ll = LinkedList()
        ll.append(1)
        ll.append(2)
        ll.append(3)
        assert ll.delete(1) is True
        assert ll.to_list() == [2, 3]

    def test_delete_middle(self):
        ll = LinkedList()
        ll.append(1)
        ll.append(2)
        ll.append(3)
        assert ll.delete(2) is True
        assert ll.to_list() == [1, 3]

    def test_delete_tail(self):
        ll = LinkedList()
        ll.append(1)
        ll.append(2)
        ll.append(3)
        assert ll.delete(3) is True
        assert ll.to_list() == [1, 2]

    def test_delete_not_found(self):
        ll = LinkedList()
        ll.append(1)
        ll.append(2)
        assert ll.delete(99) is False

    def test_delete_empty_list(self):
        ll = LinkedList()
        assert ll.delete(1) is False

    def test_find(self):
        ll = LinkedList()
        ll.append("a")
        ll.append("b")
        ll.append("c")
        assert ll.find("b") is True
        assert ll.find("z") is False

    def test_size(self):
        ll = LinkedList()
        assert ll.size() == 0
        ll.append(1)
        ll.append(2)
        assert ll.size() == 2
        ll.delete(1)
        assert ll.size() == 1

    def test_is_empty(self):
        ll = LinkedList()
        assert ll.is_empty() is True
        ll.append(1)
        assert ll.is_empty() is False

    def test_to_list_empty(self):
        ll = LinkedList()
        assert ll.to_list() == []
