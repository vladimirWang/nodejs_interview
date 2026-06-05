## 低难度
1. 什么是主键、唯一键、外键？
> 唯一标识单条记录，一张表只能 1 个主键
> 字段值全表不能重复，但允许一个 NULL；一张表可以建立多个唯一索引，比如邮箱、手机号。
> 子表字段关联主表主键，用来约束数据完整性，保证子表引用的数据在主表真实存在，实现表与表关联。
2. 如何查询不重复的数据（去重）
```sql
select MAX(username) from user group by salt;
select distinct salt from user;
```
3. DELETE、DROP、TRUNCATE 区别
> DELETE 可以加 WHERE 删指定数据；TRUNCATE 只能清空全表
> DELETE 不重置自增；TRUNCATE 重置自增；DROP 直接删表
> DELETE 是 DML，逐行删除，若外键配置ON DELETE CASCADE，删会自动同步删关联表数据；TRUNCATE 不支持级联
4. 最左匹配原则简单解释
> 建立联合索引 (a,b,c)，遵循从左往右匹配，查询条件从最左列开始才能走索引；
> 跳过左侧字段、乱序写条件，无法完全利用索引；
> 出现 >、<、>=、between、左模糊 like 'xx%' 这类范围，该字段右边的列失效，不再走索引。
5. 如何开启事务？提交与回滚
> 开启事务 start transaction 或 begin， 成功则提交 commit, 失败则回滚 rollback
> 只有innodb支持事务
6. 如何用sql加索引
```sql
CREATE INDEX idx_name ON 表名(name);
DROP INDEX idx_name ON client2;

ALTER TABLE client2 DROP INDEX idx_name;
ALTER TABLE client2 ADD INDEX idx_name(`name`);
```
7. 该表结构什么是否用change, 什么时候用modify
> MODIFY：字段名称不变，修改类型、约束、默认值、注释，优先使用
> CHANGE：只要重命名字段（无论是否顺带改类型）必须用 CHANGE
> MySQL8.0 新增：RENAME COLUMN 旧名 TO 新名，只改名专用，不用改类型
## 中难度
1. InnoDB 和 MyISAM 区别
2. B+ 树索引原理（简单讲清楚）
3. 如何使用 EXPLAIN 分析慢查询
4. 什么是脏读、不可重复读、幻读？
5. MySQL 事务隔离级别
## 高难度
1. MySQL 间隙锁原理与作用
2. 主从复制原理
3. 千万级大表优化方案
4. 线上 MySQL CPU 高、慢查询爆了如何排查？
5. redo log 和 undo log 作用