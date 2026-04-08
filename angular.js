var app = angular.module("expenseApp", []);

app.controller("mainController", function($scope) {
  $scope.transactions = [];
  $scope.balance = 0;

  window.addTransaction = function(data) {
    $scope.$apply(function() {
      $scope.transactions.push(data);
      updateBalance();
    });
  };

  $scope.deleteItem = function(index) {
    $scope.transactions.splice(index, 1);
    updateBalance();
  };

  function updateBalance() {
    let total = 0;
    $scope.transactions.forEach(t => {
      total += t.type === 'income' ? t.amount : -t.amount;
    });
    $scope.balance = total;
  }
});